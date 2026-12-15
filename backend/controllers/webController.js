
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const User = require('../models/User');
const Route = require('../models/Route');
const Stop = require('../models/Stop');
const Vehicle = require('../models/Vehicle');
const Trip = require('../models/Trip');
const Booking = require('../models/Booking');

// TRANG ĐĂNG NHẬP
exports.showLogin = (req, res) => {
    res.render('login', { error: null });
};

// XỬ LÝ ĐĂNG NHẬP ADMIN
exports.login = async (req, res, next) => {
    try {
        const { email, password } = req.body || {};

        if (
            typeof email !== 'string' ||
            typeof password !== 'string' ||
            !email.trim() ||
            !password
        ) {
            return res.status(400).render('login', {
                error: 'Vui lòng nhập đầy đủ thông tin'
            });
        }

        const user = await User.findOne({
            email: email.trim().toLowerCase(),
            role: 'admin',
            active: true
        }).select('+password');

        if (
            !user ||
            !(await bcrypt.compare(password, user.password))
        ) {
            return res.status(401).render('login', {
                error: 'Tài khoản hoặc mật khẩu không chính xác'
            });
        }

        const token = jwt.sign(
            { id: user._id },
            process.env.JWT_SECRET,
            {
                algorithm: 'HS256',
                expiresIn: '8h'
            }
        );

        res.cookie('ocean_admin', token, {
            httpOnly: true,
            sameSite: 'strict',
            secure: process.env.NODE_ENV === 'production',
            maxAge: 8 * 60 * 60 * 1000
        });

        res.redirect('/dashboard');

    } catch (error) {
        next(error);
    }
};

// KIỂM TRA QUYỀN ADMIN
exports.requireAdmin = async (req, res, next) => {
    try {
        const token = req.cookies.ocean_admin;

        if (!token) {
            return res.redirect('/login');
        }

        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET,
            { algorithms: ['HS256'] }
        );

        const user = await User.findOne({
            _id: decoded.id,
            role: 'admin',
            active: true
        });

        if (!user) {
            return res.redirect('/login');
        }

        req.admin = user;
        next();

    } catch (error) {
        res.clearCookie('ocean_admin');
        res.redirect('/login');
    }
};

// DASHBOARD DỮ LIỆU THẬT
exports.dashboard = async (req, res, next) => {
    try {
        const [
            routes,
            stops,
            vehicles,
            drivers,
            trips,
            bookings,
            passengers,
            revenue,
            recentBookings
        ] = await Promise.all([
            Route.countDocuments(),
            Stop.countDocuments(),
            Vehicle.countDocuments(),
            User.countDocuments({ role: 'driver' }),
            Trip.countDocuments(),
            Booking.countDocuments(),
            User.countDocuments({ role: 'passenger' }),

            Booking.aggregate([
                {
                    $match: {
                        status: {
                            $in: [
                                'confirmed',
                                'boarded',
                                'completed'
                            ]
                        }
                    }
                },
                {
                    $group: {
                        _id: null,
                        total: { $sum: '$totalPrice' }
                    }
                }
            ]),

            Booking.find()
                .populate('passenger', 'fullname')
                .populate({
                    path: 'trip',
                    populate: {
                        path: 'route',
                        select: 'name'
                    }
                })
                .sort({ createdAt: -1 })
                .limit(8)
        ]);

        res.set('Cache-Control', 'no-store');

        res.render('dashboard', {
            admin: req.admin,
            stats: {
                routes,
                stops,
                vehicles,
                drivers,
                trips,
                bookings,
                passengers,
                revenue: revenue[0]?.total || 0
            },
            recentBookings
        });

    } catch (error) {
        next(error);
    }
};

// ĐĂNG XUẤT
exports.logout = (req, res) => {
    res.clearCookie('ocean_admin');
    res.redirect('/login');
};
