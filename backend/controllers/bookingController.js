
const Booking = require('../models/Booking');
const Trip = require('../models/Trip');
const Stop = require('../models/Stop');
const mongoose = require('mongoose');
const crypto = require('crypto');

const populateBooking = (query) => {
    return query
        .populate('passenger', 'fullname email phone')
        .populate('pickupStop', 'name address offsetMinutes')
        .populate({
            path: 'trip',
            populate: [
                {
                    path: 'route',
                    select: 'code name origin destination'
                },
                {
                    path: 'vehicle',
                    select: 'name plateNumber capacity'
                },
                {
                    path: 'driver',
                    select: 'fullname'
                }
            ]
        });
};

const canAccess = (booking, user) => {
    if (user.role === 'admin') {
        return true;
    }

    if (user.role === 'passenger') {
        return String(booking.passenger?._id || booking.passenger)
            === String(user._id);
    }

    if (user.role === 'driver') {
        return String(booking.trip?.driver?._id || booking.trip?.driver)
            === String(user._id);
    }

    return false;
};

// DANH SÁCH VÉ
exports.getBookings = async (req, res, next) => {
    try {
        const filter = {};

        if (req.user.role === 'passenger') {
            filter.passenger = req.user._id;
        }

        if (req.user.role === 'driver') {
            const trips = await Trip.find({
                driver: req.user._id
            }).select('_id');

            filter.trip = {
                $in: trips.map(t => t._id)
            };
        }

        if (req.query.status) {
            filter.status = String(req.query.status);
        }

        if (req.query.search) {
            filter.bookingCode = String(
                req.query.search
            ).trim().toUpperCase();
        }

        const bookings = await populateBooking(
            Booking.find(filter)
        ).sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: bookings.length,
            data: bookings
        });

    } catch (error) {
        next(error);
    }
};

// CHI TIẾT VÉ
exports.getBooking = async (req, res, next) => {
    try {
        const booking = await populateBooking(
            Booking.findById(req.params.id)
        );

        if (!booking) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy vé'
            });
        }

        if (!canAccess(booking, req.user)) {
            return res.status(403).json({
                success: false,
                message: 'Bạn không có quyền xem vé này'
            });
        }

        res.status(200).json({
            success: true,
            data: booking
        });

    } catch (error) {
        next(error);
    }
};

// ĐẶT VÉ
exports.createBooking = async (req, res, next) => {
    let reservedTrip = null;
    let quantity = 0;
    let bookingCreated = false;

    try {
        const body = req.body || {};

        quantity = body.quantity ?? 1;

        const {
            trip,
            pickupStop,
            note = ''
        } = body;

        if (
            typeof trip !== 'string' ||
            typeof pickupStop !== 'string' ||
            !mongoose.isValidObjectId(trip) ||
            !mongoose.isValidObjectId(pickupStop) ||
            !Number.isInteger(quantity) ||
            quantity < 1 ||
            typeof note !== 'string'
        ) {
            return res.status(400).json({
                success: false,
                message: 'Thông tin đặt vé không hợp lệ'
            });
        }

        const tripData = await Trip.findById(trip);

        if (
            !tripData ||
            tripData.status !== 'scheduled' ||
            tripData.departureTime <= new Date()
        ) {
            return res.status(400).json({
                success: false,
                message: 'Chuyến xe không còn mở đặt vé'
            });
        }

        const stop = await Stop.findOne({
            _id: pickupStop,
            route: tripData.route,
            active: true
        });

        if (!stop) {
            return res.status(400).json({
                success: false,
                message: 'Điểm đón không thuộc tuyến đường'
            });
        }

        // GIỮ GHẾ BẰNG CẬP NHẬT NGUYÊN TỬ
        reservedTrip = await Trip.findOneAndUpdate(
            {
                _id: trip,
                route: tripData.route,
                status: 'scheduled',
                departureTime: { $gt: new Date() },

                $expr: {
                    $gte: [
                        {
                            $subtract: [
                                '$capacity',
                                '$bookedSeats'
                            ]
                        },
                        quantity
                    ]
                }
            },
            {
                $inc: {
                    bookedSeats: quantity
                }
            },
            {
                new: true
            }
        );

        if (!reservedTrip) {
            return res.status(409).json({
                success: false,
                message: 'Chuyến xe đã hết ghế hoặc không còn khả dụng'
            });
        }

        const bookingCode =
            'OE-' + crypto.randomBytes(8)
                .toString('hex')
                .toUpperCase();

        const booking = await Booking.create({
            bookingCode,
            passenger: req.user._id,
            trip,
            pickupStop,
            quantity,
            totalPrice: reservedTrip.price * quantity,
            status: 'confirmed',
            note: note.trim()
        });

        bookingCreated = true;

        res.status(201).json({
            success: true,
            message: 'Đặt vé thành công',
            data: booking
        });

    } catch (error) {

        // HOÀN LẠI GHẾ NẾU TẠO VÉ THẤT BẠI
        if (reservedTrip && !bookingCreated) {
            try {
                await Trip.updateOne(
                    {
                        _id: reservedTrip._id,
                        bookedSeats: { $gte: quantity }
                    },
                    {
                        $inc: {
                            bookedSeats: -quantity
                        }
                    }
                );
            } catch (rollbackError) {
                console.error(rollbackError.message);
            }
        }

        next(error);
    }
};

// ĐỔI ĐIỂM ĐÓN VÀ GHI CHÚ
exports.updateBooking = async (req, res, next) => {
    try {
        const booking = await Booking.findById(
            req.params.id
        ).populate('trip');

        if (!booking || !booking.trip) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy vé'
            });
        }

        if (!canAccess(booking, req.user)) {
            return res.status(403).json({
                success: false,
                message: 'Bạn không có quyền sửa vé này'
            });
        }

        if (
            booking.status !== 'confirmed' ||
            booking.trip.status !== 'scheduled' ||
            booking.trip.departureTime <= new Date()
        ) {
            return res.status(409).json({
                success: false,
                message: 'Vé không còn được chỉnh sửa'
            });
        }

        const {
            pickupStop,
            note
        } = req.body || {};

        const changes = {};

        if (pickupStop !== undefined) {
            const stop = await Stop.findOne({
                _id: pickupStop,
                route: booking.trip.route,
                active: true
            });

            if (!stop) {
                return res.status(400).json({
                    success: false,
                    message: 'Điểm đón không hợp lệ'
                });
            }

            changes.pickupStop = stop._id;
        }

        if (note !== undefined) {
            if (typeof note !== 'string') {
                return res.status(400).json({
                    success: false,
                    message: 'Ghi chú không hợp lệ'
                });
            }

            changes.note = note.trim();
        }

        if (Object.keys(changes).length === 0) {
            return res.status(400).json({
                success: false,
                message: 'Chưa có dữ liệu cập nhật'
            });
        }

        const updated = await Booking.findOneAndUpdate(
            {
                _id: booking._id,
                status: 'confirmed'
            },
            {
                $set: changes
            },
            {
                new: true,
                runValidators: true
            }
        );

        if (!updated) {
            return res.status(409).json({
                success: false,
                message: 'Trạng thái vé đã thay đổi'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Cập nhật vé thành công',
            data: updated
        });

    } catch (error) {
        next(error);
    }
};

// HỦY VÉ
exports.cancelBooking = async (req, res, next) => {
    try {
        const booking = await Booking.findById(
            req.params.id
        ).populate('trip');

        if (!booking || !booking.trip) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy vé'
            });
        }

        if (!canAccess(booking, req.user)) {
            return res.status(403).json({
                success: false,
                message: 'Bạn không có quyền hủy vé này'
            });
        }

        if (
            booking.status !== 'confirmed' ||
            booking.trip.status !== 'scheduled' ||
            booking.trip.departureTime <= new Date()
        ) {
            return res.status(409).json({
                success: false,
                message: 'Vé không thể hủy'
            });
        }

        const updated = await Booking.findOneAndUpdate(
            {
                _id: booking._id,
                status: 'confirmed'
            },
            {
                $set: {
                    status: 'cancelled'
                }
            },
            {
                new: true
            }
        );

        if (!updated) {
            return res.status(409).json({
                success: false,
                message: 'Vé đã thay đổi trạng thái'
            });
        }

        try {
            const result = await Trip.updateOne(
                {
                    _id: booking.trip._id,
                    bookedSeats: {
                        $gte: booking.quantity
                    }
                },
                {
                    $inc: {
                        bookedSeats: -booking.quantity
                    }
                }
            );

            if (result.modifiedCount !== 1) {
                throw new Error('Không thể hoàn lại ghế');
            }

        } catch (error) {
            await Booking.updateOne(
                {
                    _id: booking._id,
                    status: 'cancelled'
                },
                {
                    $set: {
                        status: 'confirmed'
                    }
                }
            );

            throw error;
        }

        res.status(200).json({
            success: true,
            message: 'Hủy vé thành công',
            data: updated
        });

    } catch (error) {
        next(error);
    }
};

// TÀI XẾ XÁC NHẬN LÊN XE
exports.boardBooking = async (req, res, next) => {
    try {
        const booking = await Booking.findById(
            req.params.id
        ).populate('trip');

        if (!booking || !booking.trip) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy vé'
            });
        }

        if (!canAccess(booking, req.user)) {
            return res.status(403).json({
                success: false,
                message: 'Bạn không phụ trách chuyến này'
            });
        }

        if (
            booking.status !== 'confirmed' ||
            !['scheduled', 'departed'].includes(
                booking.trip.status
            )
        ) {
            return res.status(409).json({
                success: false,
                message: 'Vé không thể xác nhận lên xe'
            });
        }

        const updated = await Booking.findOneAndUpdate(
            {
                _id: booking._id,
                status: 'confirmed'
            },
            {
                $set: {
                    status: 'boarded',
                    boardedAt: new Date()
                }
            },
            {
                new: true
            }
        );

        if (!updated) {
            return res.status(409).json({
                success: false,
                message: 'Trạng thái vé đã thay đổi'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Xác nhận hành khách lên xe thành công',
            data: updated
        });

    } catch (error) {
        next(error);
    }
};

// HOÀN THÀNH VÉ
exports.completeBooking = async (req, res, next) => {
    try {
        const booking = await Booking.findById(
            req.params.id
        ).populate('trip');

        if (!booking || !booking.trip) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy vé'
            });
        }

        if (!canAccess(booking, req.user)) {
            return res.status(403).json({
                success: false,
                message: 'Bạn không có quyền xử lý vé'
            });
        }

        if (
            booking.status !== 'boarded' ||
            booking.trip.status !== 'departed'
        ) {
            return res.status(409).json({
                success: false,
                message: 'Vé chưa đủ điều kiện hoàn thành'
            });
        }

        const updated = await Booking.findOneAndUpdate(
            {
                _id: booking._id,
                status: 'boarded'
            },
            {
                $set: {
                    status: 'completed'
                }
            },
            {
                new: true
            }
        );

        if (!updated) {
            return res.status(409).json({
                success: false,
                message: 'Trạng thái vé đã thay đổi'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Hoàn thành vé thành công',
            data: updated
        });

    } catch (error) {
        next(error);
    }
};
