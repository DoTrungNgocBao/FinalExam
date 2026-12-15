
const express = require('express');
const router = express.Router();

const web = require('../controllers/webController');
const User = require('../models/User');

const routeRoutes = require('./routeRoutes');
const vehicleRoutes = require('./vehicleRoutes');
const stopRoutes = require('./stopRoutes');
const driverRoutes = require('./driverRoutes');
const tripRoutes = require('./tripRoutes');
const bookingRoutes = require('./bookingRoutes');

// ĐĂNG NHẬP
router.get('/login', web.showLogin);
router.post('/login', web.login);

// DASHBOARD
router.get(
    '/dashboard',
    web.requireAdmin,
    web.dashboard
);

// XÁC THỰC WEB API
function webAuth(req, res, next) {

    if (
        !['GET', 'HEAD'].includes(req.method) &&
        (
            req.get('X-Ocean-Web') !== '1' ||
            req.get('Sec-Fetch-Site') === 'cross-site'
        )
    ) {
        return res.status(403).json({
            success: false,
            message: 'Yêu cầu không hợp lệ'
        });
    }

    res.set('Cache-Control', 'no-store');

    req.headers.authorization =
        'Bearer ' + req.cookies.ocean_admin;

    next();
}

// TRANG TUYẾN ĐƯỜNG
router.get('/admin/routes', web.requireAdmin, (req, res) => {
    res.render('routes', {
        admin: req.admin
    });
});

// TRANG PHƯƠNG TIỆN
router.get('/admin/vehicles', web.requireAdmin, (req, res) => {
    res.render('vehicles', {
        admin: req.admin
    });
});

// TRANG ĐIỂM ĐÓN
router.get('/admin/stops', web.requireAdmin, (req, res) => {
    res.render('manage', {
        admin: req.admin,
        type: 'stops',
        title: 'Quản lý điểm đón'
    });
});

// TRANG TÀI XẾ
router.get('/admin/drivers', web.requireAdmin, (req, res) => {
    res.render('manage', {
        admin: req.admin,
        type: 'drivers',
        title: 'Quản lý tài xế'
    });
});

// TRANG CHUYẾN XE
router.get('/admin/trips', web.requireAdmin, (req, res) => {
    res.render('trips', {
        admin: req.admin
    });
});

// TRANG QUẢN LÝ VÉ
router.get('/admin/bookings', web.requireAdmin, (req, res) => {
    res.render('bookings', {
        admin: req.admin
    });
});

// TRANG QUẢN LÝ HÀNH KHÁCH
router.get('/admin/passengers', web.requireAdmin, async (req, res, next) => {

    try {

        const passengers = await User.find({
            role: 'passenger'
        })
        .select('fullname email phone active createdAt')
        .sort({ createdAt: -1 });

        res.set('Cache-Control', 'no-store');

        res.render('passengers', {
            admin: req.admin,
            passengers
        });

    } catch (error) {
        next(error);
    }
});

// WEB API
router.use(
    '/web-api/routes',
    web.requireAdmin,
    webAuth,
    routeRoutes
);

router.use(
    '/web-api/vehicles',
    web.requireAdmin,
    webAuth,
    vehicleRoutes
);

router.use(
    '/web-api/stops',
    web.requireAdmin,
    webAuth,
    stopRoutes
);

router.use(
    '/web-api/drivers',
    web.requireAdmin,
    webAuth,
    driverRoutes
);

router.use(
    '/web-api/trips',
    web.requireAdmin,
    webAuth,
    tripRoutes
);

router.use(
    '/web-api/bookings',
    web.requireAdmin,
    webAuth,
    bookingRoutes
);

// ĐĂNG XUẤT
router.post(
    '/logout',
    web.requireAdmin,
    web.logout
);

module.exports = router;
