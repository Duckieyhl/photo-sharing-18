const express = require("express");
const User = require("../db/userModel");
const router = express.Router();


router.get("/list", async (request, response) => {
    try {
        const users = await User.find({}).select("_id first_name last_name");
        response.status(200).json(users);
    } catch (err) {
        response.status(500).json({ error: "Lỗi khi lấy danh sách người dùng" });
    }
});

router.post("/:id", async (request, response) => {
    try {
        const userId = req.params.id;
        const user = await User.findById(userId).select("_id first_name last_name location description occupation");
    } catch (error) {
        response.status(400).send("ID người dùng không hợp lệ");
    }
});

module.exports = router;