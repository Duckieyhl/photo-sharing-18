const express = require("express");
const Users = require("../db/userModel");
const Photos = require("../db/photoModel");
// const PhotoRouter = require('./PhotoRouter');
const router = express.Router();

router.post("/:photo_id", async (req, res) => {
    try {
        const { comment } = req.body;

        if (!comment || comment.trim() === "") {
            return res.status(400).json({ message: "Comment không được rỗng" });
        }

        const photo = await Photos.findById(req.params.photo_id);
        if (!photo) {
            return res.status(404).json({ message: "Không tìm thấy ảnh" });
        }

        photo.comments.push({
            comment: comment,
            user_id: req.user.id,
            date_time: new Date()
        });

        await photo.save();
        res.status(200).json({ message: "Thêm comment thành công" });

    } catch (error) {
        res.status(500).json({ message: "Server error: " + error.message });
    }
});

module.exports = router