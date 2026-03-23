const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const userController = require('../controllers/userController');

// ReadAll: Mod và Admin
router.get('/', (req, res, next) => {
    const token = req.headers.token;
    if (!token) return res.status(401).json("Chưa đăng nhập");
    jwt.verify(token.split(" ")[1], "YOUR_SECRET_KEY", (err, user) => {
        if (user && (user.roleName === 'admin' || user.roleName === 'mod')) return next();
        res.status(403).json("Không có quyền xem");
    });
}, userController.getAll);

// Thêm/Sửa/Xóa: Chỉ Admin
router.post('/', (req, res, next) => {
    const token = req.headers.token;
    jwt.verify(token.split(" ")[1], "YOUR_SECRET_KEY", (err, user) => {
        if (user && user.roleName === 'admin') return next();
        res.status(403).json("Yêu cầu quyền Admin");
    });
}, userController.create);

// ... Các route put/delete làm tương tự post ...