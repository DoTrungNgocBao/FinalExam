
const User = require('../models/User');
const Trip = require('../models/Trip');
const bcrypt = require('bcryptjs');

const escapeRegex = (value) =>
    value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const publicDriver = (driver) => {
    const data = driver.toObject();
    delete data.password;
    return data;
};

// DANH SÁCH TÀI XẾ
exports.getDrivers = async (req, res, next) => {
    try {
        const filter = {
            role: 'driver'
        };

        if (req.query.active === 'true') {
            filter.active = true;
        }

        if (req.query.active === 'false') {
            filter.active = false;
        }

        if (req.query.search) {
            const keyword = new RegExp(
                escapeRegex(String(req.query.search)),
                'i'
            );

            filter.$or = [
                { fullname: keyword },
                { email: keyword },
                { phone: keyword }
            ];
        }

        const drivers = await User.find(filter)
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: drivers.length,
            data: drivers
        });

    } catch (error) {
        next(error);
    }
};

// CHI TIẾT TÀI XẾ
exports.getDriver = async (req, res, next) => {
    try {
        const driver = await User.findOne({
            _id: req.params.id,
            role: 'driver'
        });

        if (!driver) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy tài xế'
            });
        }

        res.status(200).json({
            success: true,
            data: driver
        });

    } catch (error) {
        next(error);
    }
};

// THÊM TÀI XẾ
exports.createDriver = async (req, res, next) => {
    try {
        const {
            fullname,
            email,
            password,
            phone
        } = req.body || {};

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
                message: 'Thông tin tài xế không hợp lệ'
            });
        }

        const normalizedEmail = email.trim().toLowerCase();

        const existing = await User.findOne({
            email: normalizedEmail
        });

        if (existing) {
            return res.status(409).json({
                success: false,
                message: 'Email đã được sử dụng'
            });
        }

        const hashedPassword = await bcrypt.hash(
            password,
            12
        );

        const driver = await User.create({
            fullname: fullname.trim(),
            email: normalizedEmail,
            password: hashedPassword,
            phone: phone ? phone.trim() : '',
            role: 'driver',
            active: true
        });

        res.status(201).json({
            success: true,
            message: 'Thêm tài xế thành công',
            data: publicDriver(driver)
        });

    } catch (error) {
        next(error);
    }
};

// CẬP NHẬT TÀI XẾ
exports.updateDriver = async (req, res, next) => {
    try {
        const driver = await User.findOne({
            _id: req.params.id,
            role: 'driver'
        });

        if (!driver) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy tài xế'
            });
        }

        const {
            fullname,
            phone,
            active
        } = req.body || {};

        if (fullname !== undefined) {
            if (
                typeof fullname !== 'string' ||
                !fullname.trim()
            ) {
                return res.status(400).json({
                    success: false,
                    message: 'Họ tên không hợp lệ'
                });
            }

            driver.fullname = fullname.trim();
        }

        if (phone !== undefined) {
            if (typeof phone !== 'string') {
                return res.status(400).json({
                    success: false,
                    message: 'Số điện thoại không hợp lệ'
                });
            }

            driver.phone = phone.trim();
        }

        if (active !== undefined) {
            if (typeof active !== 'boolean') {
                return res.status(400).json({
                    success: false,
                    message: 'Trạng thái không hợp lệ'
                });
            }

            if (active === false) {
                const activeTrip = await Trip.exists({
                    driver: driver._id,
                    status: {
                        $in: ['scheduled', 'departed']
                    }
                });

                if (activeTrip) {
                    return res.status(409).json({
                        success: false,
                        message: 'Tài xế đang được phân công chuyến'
                    });
                }
            }

            driver.active = active;
        }

        await driver.save();

        res.status(200).json({
            success: true,
            message: 'Cập nhật tài xế thành công',
            data: publicDriver(driver)
        });

    } catch (error) {
        next(error);
    }
};

// XÓA TÀI XẾ
exports.deleteDriver = async (req, res, next) => {
    try {
        const driver = await User.findOne({
            _id: req.params.id,
            role: 'driver'
        });

        if (!driver) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy tài xế'
            });
        }

        const trip = await Trip.exists({
            driver: driver._id
        });

        if (trip) {
            return res.status(409).json({
                success: false,
                message: 'Tài xế đã có lịch sử chuyến xe, không thể xóa'
            });
        }

        await driver.deleteOne();

        res.status(200).json({
            success: true,
            message: 'Xóa tài xế thành công'
        });

    } catch (error) {
        next(error);
    }
};
