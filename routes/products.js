const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const productController = require('../controllers/productController');

// GET: Tất cả user - không đăng nhập
router.get('/', productController.getAll);

// Create và Update: Mod, Admin
router.post('/', (req, res, next) => {
    const token = req.headers.token;
    if (!token) return res.status(401).json("Chưa đăng nhập");
    jwt.verify(token.split(" ")[1], "YOUR_SECRET_KEY", (err, user) => {
        if (user && (user.roleName === 'admin' || user.roleName === 'mod')) return next();
        res.status(403).json("Không có quyền tạo");
    });
}, productController.create);

router.put('/:id', (req, res, next) => {
    const token = req.headers.token;
    if (!token) return res.status(401).json("Chưa đăng nhập");
    jwt.verify(token.split(" ")[1], "YOUR_SECRET_KEY", (err, user) => {
        if (user && (user.roleName === 'admin' || user.roleName === 'mod')) return next();
        res.status(403).json("Không có quyền sửa");
    });
}, productController.update);

// Delete: Chỉ Admin
router.delete('/:id', (req, res, next) => {
    const token = req.headers.token;
    if (!token) return res.status(401).json("Chưa đăng nhập");
    jwt.verify(token.split(" ")[1], "YOUR_SECRET_KEY", (err, user) => {
        if (user && user.roleName === 'admin') return next();
        res.status(403).json("Chỉ Admin mới có quyền xóa");
    });
}, productController.delete);

module.exports = router;