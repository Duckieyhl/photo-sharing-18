const express = require("express");
const Users = require("../db/userModel");
const router = express.Router();

router.post('/user', async (req, res) => {
    try {
        const { login_name, password, first_name, last_name, location, description, occupation } = req.body;

        if (!login_name) {
            return res.status(400).json({ message: "login_name là bắt buộc" });
        }
        if (!password) {
            return res.status(400).json({ message: "password là bắt buộc" });
        }
        if (!first_name) {
            return res.status(400).json({ message: "first_name là bắt buộc" });
        }
        if (!last_name) {
            return res.status(400).json({ message: "last_name là bắt buộc" });
        }

        const existingUser = await Users.findOne({ login_name });
        if (existingUser) {
            return res.status(400).json({ message: "login_name đã tồn tại" });
        }

        const newUser = await Users.create({
            login_name,
            password,
            first_name,
            last_name,
            location: location || "",
            description: description || "",
            occupation: occupation || ""
        });

        return res.status(201).json({ login_name: newUser.login_name });

    } catch (error) {
        return res.status(500).json({ message: "Lỗi server: " + error.message });
    }
});

router.get("/list", async (req, res) => { //list
    try {
        const users = await Users.find({}).select("_id first_name last_name");
        res.status(200).json(users);
    } catch (err) {
        res.status(500).json({ error: "Lỗi khi lấy danh sách người dùng" });
    }
});

router.get("/:id", async (req, res) => { // detail
    try {
        const userId = req.params.id;
        const user = await Users.findById(userId).select(
            "_id first_name last_name location description occupation"
        );
        if (!user) {
            return res.status(404).send("Không tìm thấy người dùng");
        }

        res.status(200).json(user);
    } catch (error) {
        res.status(400).send("ID người dùng không hợp lệ");
    }
});



module.exports = router;