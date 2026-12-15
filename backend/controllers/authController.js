
const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const createToken = (id) => {
    return jwt.sign(
        { id },
        process.env.JWT_SECRET,
        {
            algorithm: 'HS256',
            expiresIn: process.env.JWT_EXPIRES_IN || '7d'
        }
    );
};

const publicUser = (user) => ({
    id: user._id,
    fullname: user.fullname,
    email: user.email,
    phone: user.phone,
    role: user.role,
    active: user.active
});

// ĐĂNG KÝ
exports.register = async (req, res, next) => {
    try {
        const { fullname, email, password, phone } = req.body;

        if (
            typeof fullname !== 'string' ||
            !fullname.trim() ||
            typeof email !== 'string' ||
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) ||
            typeof password !== 'string' ||
            password.length < 8 ||
            Buffer.byteLength(password, 'utf8') > 72 ||
            (phone !== undefined && typeof phone !== 'string')
        ) {
            return res.status(400).json({
                success: false,
                message: 'Thông tin không hợp lệ. Mật khẩu tối thiểu 8 ký tự và tối đa 72 byte'
            });
        }

        const normalizedEmail = email.trim().toLowerCase();

        const existingUser = await User.findOne({
            email: normalizedEmail
        });

        if (existingUser) {
            return res.status(409).json({
                success: false,
                message: 'Email đã được sử dụng'
            });
        }

        const hashedPassword = await bcrypt.hash(password, 12);

        const user = await User.create({
            fullname: fullname.trim(),
            email: normalizedEmail,
            password: hashedPassword,
            phone: phone ? phone.trim() : '',
            role: 'passenger'
        });

        res.status(201).json({
            success: true,
            message: 'Đăng ký thành công',
            token: createToken(user._id),
            user: publicUser(user)
        });

    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                success: false,
                message: 'Email đã được sử dụng'
            });
        }
        next(error);
    }
};

// ĐĂNG NHẬP
exports.login = async (req, res, next) => {
    try {
        const { email, password } = req.body;

        if (
            typeof email !== 'string' ||
            !email.trim() ||
            typeof password !== 'string' ||
            !password ||
            Buffer.byteLength(password, 'utf8') > 72
        ) {
            return res.status(400).json({
                success: false,
                message: 'Vui lòng nhập email và mật khẩu hợp lệ'
            });
        }

        const user = await User.findOne({
            email: email.trim().toLowerCase()
        }).select('+password');

        if (!user || !user.active) {
            return res.status(401).json({
                success: false,
                message: 'Email hoặc mật khẩu không chính xác'
            });
        }

        const isMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!isMatch) {
            return res.status(401).json({
                success: false,
                message: 'Email hoặc mật khẩu không chính xác'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Đăng nhập thành công',
            token: createToken(user._id),
            user: publicUser(user)
        });

    } catch (error) {
        next(error);
    }
};

// XEM HỒ SƠ
exports.getProfile = async (req, res) => {
    res.status(200).json({
        success: true,
        user: publicUser(req.user)
    });
};

// CẬP NHẬT HỒ SƠ
exports.updateProfile = async (req, res, next) => {
    try {
        const { fullname, phone } = req.body;

        if (
            fullname !== undefined &&
            (typeof fullname !== 'string' || !fullname.trim())
        ) {
            return res.status(400).json({
                success: false,
                message: 'Họ tên không hợp lệ'
            });
        }

        if (phone !== undefined && typeof phone !== 'string') {
            return res.status(400).json({
                success: false,
                message: 'Số điện thoại không hợp lệ'
            });
        }

        if (fullname !== undefined) {
            req.user.fullname = fullname.trim();
        }

        if (phone !== undefined) {
            req.user.phone = phone.trim();
        }

        await req.user.save();

        res.status(200).json({
            success: true,
            message: 'Cập nhật hồ sơ thành công',
            user: publicUser(req.user)
        });

    } catch (error) {
        next(error);
    }
};
