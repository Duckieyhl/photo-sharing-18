const express = require("express");
const mongoose = require("mongoose");
const Photo = require("../db/photoModel");
const router = express.Router();
const User = require("../db/userModel");
const multer = require("multer");
const path = require("path");

const storage = multer.diskStorage({
    destination: "./images/",
    filename: (req, file, cb) => {
        cb(null, Date.now() + path.extname(file.originalname));
    }
});
const upload = multer({ storage });


router.get("/:userId", async (req, res) => { // lấy ảnh và các comments
    const userId = req.params.userId;
    console.log("Nhận userId là", req.params.userId);

    try {
        const objectId = new mongoose.Types.ObjectId(userId);
        console.log("ObjectId ok:", objectId);

        const photos = await Photo.find({ user_id: objectId })
            .select("_id user_id file_name date_time comments")
            .populate({
                path: "comments.user_id",
                model: "Users",
                select: "_id first_name last_name"
            });

        console.log("Photos tìm được:", photos.length);

        if (!photos || photos.length === 0) {
            return res.status(200).json([]);
        }

        const processedPhotos = photos.map(photo => {
            const photoObj = photo.toObject();
            if (photoObj.comments) {
                photoObj.comments = photoObj.comments.map(comment => {
                    const { user_id, ...rest } = comment;
                    return { ...rest, user: user_id };
                });
            }
            return photoObj;
        });

        res.status(200).json(processedPhotos);

    } catch (err) {
        console.error(err);
        res.status(400).send("ID người dùng không hợp lệ.");
    }
});

router.post('/new', upload.single("photo"), async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ message: "Không có file" });
        }

        const photo = await Photo.create({ // Photo không phải Photos
            file_name: req.file.filename,   // lấy từ multer
            user_id: req.user.id,
            date_time: new Date()
        });

        res.status(200).json(photo);
    } catch (error) {
        res.status(500).json({ message: "Server error: " + error.message });
    }
});


module.exports = router;