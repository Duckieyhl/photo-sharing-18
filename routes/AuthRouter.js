const express = require("express");
const mongoose = require("mongoose");
const Photo = require("../db/photoModel");
const router = express.Router();
const Users = require("../db/userModel");
const jwt = require('jsonwebtoken');

router.post("/login", async (req, res) => {
    try {
        const { login_name, password } = req.body; // đổi username → login_name
        console.log("Body nhận được:", login_name, password);

        const member = await Users.findOne({ login_name }); // tìm đúng field

        console.log("Tìm thấy user:", member);
        if (!member) {
            return res.status(400).json({ message: "Invalid username or password" });
        }

        if (password !== member.password) {
            return res.status(400).json({ message: "Invalid username or password" });
        }

        const token = jwt.sign(
            {
                id: member._id,
                login_name: member.login_name,
                first_name: member.first_name,
            },
            process.env.JWT_SECRET,
            { expiresIn: '1d' }
        );

        // trả về cả token lẫn user info
        res.status(200).json({
            token,
            user: {
                _id: member._id,
                first_name: member.first_name,
                last_name: member.last_name,
                login_name: member.login_name,
            }
        });
    } catch (error) {
        console.error("Lỗi login:", error.message);
        res.status(500).json({ message: "Server error", error: error.message });
    }
});

router.post("/logout", async (req, res) => {
    try {
        // JWT không cần xóa server-side
        // Chỉ cần báo client xóa token
        res.status(200).json({ message: "Logout successful" });
    } catch (error) {
        res.status(500).json({ message: "Server error" });
    }
});

module.exports = router;
