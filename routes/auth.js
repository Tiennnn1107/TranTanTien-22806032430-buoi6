const express = require('express');
const router = express.Router();
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const User = require('../models/User'); // Đảm bảo đường dẫn này đúng với project của bạn

router.post('/change-password', async (req, res) => {
    try {
        const { oldpassword, newpassword } = req.body;
        const token = req.headers.token;
        if (!token) return res.status(401).json("Chưa đăng nhập");

        // Verify token để lấy ID user
        const decoded = jwt.verify(token.split(" ")[1], "YOUR_SECRET_KEY");
        const user = await User.findById(decoded.id);

        // Check mật khẩu cũ
        const validPassword = await bcrypt.compare(oldpassword, user.password);
        if (!validPassword) return res.status(400).json("Mật khẩu cũ không đúng");

        // Hash và lưu mật khẩu mới
        const salt = await bcrypt.genSalt(10);
        user.password = await bcrypt.hash(newpassword, salt);
        await user.save();

        res.status(200).json("Đổi mật khẩu thành công");
    } catch (err) {
        res.status(500).json(err.message);
    }
});

module.exports = router;