
const express = require('express');
const cors = require('cors');
const path = require('path');
const cookieParser = require('cookie-parser');

// KHAI BÁO ROUTES
const authRoutes = require('./routes/authRoutes');
const routeRoutes = require('./routes/routeRoutes');
const stopRoutes = require('./routes/stopRoutes');
const vehicleRoutes = require('./routes/vehicleRoutes');
const driverRoutes = require('./routes/driverRoutes');
const tripRoutes = require('./routes/tripRoutes');
const bookingRoutes = require('./routes/bookingRoutes');
const webRoutes = require('./routes/webRoutes');

// KHỞI TẠO EXPRESS
const app = express();

// MIDDLEWARE
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// CẤU HÌNH EJS
app.set('view engine', 'ejs');

app.set(
    'views',
    path.join(__dirname, 'views')
);

// THƯ MỤC TĨNH
app.use(
    express.static(
        path.join(__dirname, 'public')
    )
);

// TRANG CHỦ WEBSITE
app.get('/', (req, res) => {
    res.redirect('/dashboard');
});

// KIỂM TRA BACKEND
app.get('/api/health', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'OCEAN EXPRESS API ONLINE',
        version: '1.0.0'
    });
});

// RESTFUL API
app.use('/api/auth', authRoutes);
app.use('/api/routes', routeRoutes);
app.use('/api/stops', stopRoutes);
app.use('/api/vehicles', vehicleRoutes);
app.use('/api/drivers', driverRoutes);
app.use('/api/trips', tripRoutes);
app.use('/api/bookings', bookingRoutes);

// WEBSITE QUẢN TRỊ
app.use('/', webRoutes);

// XỬ LÝ 404
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: 'Không tìm thấy đường dẫn'
    });
});

// XỬ LÝ LỖI
app.use((err, req, res, next) => {
    console.error(err.message);

    if (
        err.name === 'ValidationError' ||
        err.name === 'CastError' ||
        err.type === 'entity.parse.failed'
    ) {
        return res.status(400).json({
            success: false,
            message: 'Dữ liệu không hợp lệ'
        });
    }

    if (err.code === 11000) {
        return res.status(409).json({
            success: false,
            message: 'Dữ liệu đã tồn tại'
        });
    }

    res.status(500).json({
        success: false,
        message: 'Lỗi máy chủ'
    });
});

module.exports = app;
