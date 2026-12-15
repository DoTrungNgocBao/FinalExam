
const express = require('express');
const router = express.Router();

const authController = require('../controllers/authController');

const {
    protect,
    authorize
} = require('../middleware/auth');

router.post('/register', authController.register);

router.post('/login', authController.login);

router.get(
    '/profile',
    protect,
    authController.getProfile
);

router.put(
    '/profile',
    protect,
    authController.updateProfile
);

// API kiểm tra quyền Admin
router.get(
    '/admin-check',
    protect,
    authorize('admin'),
    (req, res) => {
        res.json({
            success: true,
            message: 'Bạn có quyền quản trị hệ thống'
        });
    }
);

module.exports = router;
