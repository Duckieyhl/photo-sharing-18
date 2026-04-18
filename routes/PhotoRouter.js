const express = require("express");
const Photo = require("../db/photoModel");
const router = express.Router();

// router.post("/", async (request, response) => {

// });

router.get("/photosOfUser/:id", async (req, res) => {
    const userId = req.params.id;

    try {
        const photos = await Photo.find({ user_id: userId })
            .select("_id user_id file_name date_time comments")
            .populate({
                path: "comments.user_id",
                model: "User",
                select: "_id first_name last_name"
            });

        if (!photos || photos.length === 0) {
            return res.status(400).send("Không tìm thấy ảnh cho người dùng này.");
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
        res.status(400).send("ID người dùng không hợp lệ.");
    }
});

module.exports = router;
