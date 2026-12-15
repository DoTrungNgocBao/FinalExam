
const Trip = require('../models/Trip');
const Route = require('../models/Route');
const Vehicle = require('../models/Vehicle');
const User = require('../models/User');
const Booking = require('../models/Booking');

// HIỂN THỊ THÔNG TIN LIÊN QUAN
const populateTrip = (query) => {
    return query
        .populate('route', 'code name origin destination duration')
        .populate('vehicle', 'plateNumber name type capacity')
        .populate('driver', 'fullname');
};

const allowedFields = [
    'route',
    'vehicle',
    'driver',
    'departureTime',
    'arrivalTime',
    'price'
];

const getInput = (body = {}) => {
    const data = {};

    for (const field of allowedFields) {
        if (body[field] !== undefined) {
            data[field] = body[field];
        }
    }

    return data;
};

// KIỂM TRA DỮ LIỆU CHUYẾN XE
const validateTrip = async (data, excludeId = null) => {
    const route = await Route.findById(data.route);
    const vehicle = await Vehicle.findById(data.vehicle);
    const driver = await User.findOne({
        _id: data.driver,
        role: 'driver',
        active: true
    });

    if (!route || !route.active) {
        return { error: 'Tuyến đường không hợp lệ' };
    }

    if (!vehicle || vehicle.status !== 'available') {
        return { error: 'Phương tiện không sẵn sàng' };
    }

    if (!driver) {
        return { error: 'Tài xế không hợp lệ' };
    }

    const departure = new Date(data.departureTime);
    const arrival = new Date(data.arrivalTime);

    if (
        !Number.isFinite(departure.getTime()) ||
        !Number.isFinite(arrival.getTime()) ||
        arrival <= departure ||
        departure <= new Date()
    ) {
        return { error: 'Thời gian chuyến xe không hợp lệ' };
    }

    if (
        (arrival - departure) / 60000 < route.duration
    ) {
        return { error: 'Thời lượng chuyến ngắn hơn thời lượng tuyến' };
    }

    if (
        typeof data.price !== 'number' ||
        !Number.isFinite(data.price) ||
        data.price < 0
    ) {
        return { error: 'Giá vé không hợp lệ' };
    }

    const conflictFilter = {
        status: {
            $in: ['scheduled', 'departed']
        },

        departureTime: {
            $lt: arrival
        },

        arrivalTime: {
            $gt: departure
        },

        $or: [
            { vehicle: vehicle._id },
            { driver: driver._id }
        ]
    };

    if (excludeId) {
        conflictFilter._id = { $ne: excludeId };
    }

    const conflict = await Trip.exists(conflictFilter);

    if (conflict) {
        return {
            error: 'Xe hoặc tài xế bị trùng lịch',
            status: 409
        };
    }

    return {
        capacity: vehicle.capacity,
        departureTime: departure,
        arrivalTime: arrival
    };
};

// DANH SÁCH CHUYẾN XE
exports.getTrips = async (req, res, next) => {
    try {
        const filter = {};

        if (req.user.role === 'driver') {
            filter.driver = req.user._id;
        }

        if (req.user.role === 'passenger') {
            filter.status = 'scheduled';
            filter.departureTime = { $gt: new Date() };
        } else if (req.query.status) {
            filter.status = String(req.query.status);
        }

        if (req.query.route) {
            filter.route = String(req.query.route);
        }

        const trips = await populateTrip(
            Trip.find(filter)
        ).sort({ departureTime: 1 });

        res.status(200).json({
            success: true,
            count: trips.length,
            data: trips.map(trip => ({
                ...trip.toObject(),
                availableSeats:
                    trip.capacity - trip.bookedSeats
            }))
        });

    } catch (error) {
        next(error);
    }
};

// CHI TIẾT CHUYẾN XE
exports.getTrip = async (req, res, next) => {
    try {
        const trip = await populateTrip(
            Trip.findById(req.params.id)
        );

        if (!trip) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy chuyến xe'
            });
        }

        if (
            req.user.role === 'driver' &&
            String(trip.driver?._id) !== String(req.user._id)
        ) {
            return res.status(403).json({
                success: false,
                message: 'Bạn không có quyền xem chuyến này'
            });
        }

        if (
            req.user.role === 'passenger' &&
            (
                trip.status !== 'scheduled' ||
                trip.departureTime <= new Date()
            )
        ) {
            return res.status(404).json({
                success: false,
                message: 'Chuyến xe không còn mở đặt chỗ'
            });
        }

        res.status(200).json({
            success: true,
            data: {
                ...trip.toObject(),
                availableSeats:
                    trip.capacity - trip.bookedSeats
            }
        });

    } catch (error) {
        next(error);
    }
};

// TẠO CHUYẾN XE
exports.createTrip = async (req, res, next) => {
    try {
        const data = getInput(req.body);

        const result = await validateTrip(data);

        if (result.error) {
            return res.status(result.status || 400).json({
                success: false,
                message: result.error
            });
        }

        const trip = await Trip.create({
            ...data,
            capacity: result.capacity,
            departureTime: result.departureTime,
            arrivalTime: result.arrivalTime,
            bookedSeats: 0,
            status: 'scheduled'
        });

        res.status(201).json({
            success: true,
            message: 'Tạo chuyến xe thành công',
            data: trip
        });

    } catch (error) {
        next(error);
    }
};

// CẬP NHẬT CHUYẾN XE
exports.updateTrip = async (req, res, next) => {
    try {
        const trip = await Trip.findById(req.params.id);

        if (!trip) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy chuyến xe'
            });
        }

        if (trip.status !== 'scheduled') {
            return res.status(409).json({
                success: false,
                message: 'Chỉ được sửa chuyến chưa khởi hành'
            });
        }

        const booking = await Booking.exists({
            trip: trip._id,
            status: {
                $in: ['confirmed', 'boarded']
            }
        });

        if (booking || trip.bookedSeats > 0) {
            return res.status(409).json({
                success: false,
                message: 'Chuyến đã có người đặt vé'
            });
        }

        const data = {
            ...trip.toObject(),
            ...getInput(req.body)
        };

        const result = await validateTrip(
            data,
            trip._id
        );

        if (result.error) {
            return res.status(result.status || 400).json({
                success: false,
                message: result.error
            });
        }

        Object.assign(trip, getInput(req.body));

        trip.capacity = result.capacity;
        trip.departureTime = result.departureTime;
        trip.arrivalTime = result.arrivalTime;

        await trip.save();

        res.status(200).json({
            success: true,
            message: 'Cập nhật chuyến xe thành công',
            data: trip
        });

    } catch (error) {
        next(error);
    }
};

// CẬP NHẬT TRẠNG THÁI
exports.updateStatus = async (req, res, next) => {
    try {
        const { status } = req.body || {};

        const trip = await Trip.findById(req.params.id);

        if (!trip) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy chuyến xe'
            });
        }

        if (
            req.user.role === 'driver' &&
            String(trip.driver) !== String(req.user._id)
        ) {
            return res.status(403).json({
                success: false,
                message: 'Đây không phải chuyến của bạn'
            });
        }

        const transitions = {
            scheduled: ['departed', 'cancelled'],
            departed: ['completed'],
            completed: [],
            cancelled: []
        };

        if (!transitions[trip.status].includes(status)) {
            return res.status(400).json({
                success: false,
                message: 'Không thể chuyển sang trạng thái này'
            });
        }

        if (
            status === 'cancelled' &&
            req.user.role !== 'admin'
        ) {
            return res.status(403).json({
                success: false,
                message: 'Chỉ Admin được hủy chuyến'
            });
        }

        if (status === 'cancelled' || status === 'completed') {
            const pendingBooking = await Booking.exists({
                trip: trip._id,
                status: { $in: ['confirmed', 'boarded'] }
            });

            if (pendingBooking) {
                return res.status(409).json({
                    success: false,
                    message: 'Cần xử lý các vé còn hiệu lực trước'
                });
            }
        }

        const updatedTrip = await Trip.findOneAndUpdate(
            {
                _id: trip._id,
                status: trip.status
            },
            { $set: { status } },
            {
                new: true,
                runValidators: true
            }
        );

        if (!updatedTrip) {
            return res.status(409).json({
                success: false,
                message: 'Trạng thái đã thay đổi, vui lòng tải lại'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Cập nhật trạng thái thành công',
            data: updatedTrip
        });

    } catch (error) {
        next(error);
    }
};

// XÓA CHUYẾN XE
exports.deleteTrip = async (req, res, next) => {
    try {
        const trip = await Trip.findById(req.params.id);

        if (!trip) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy chuyến xe'
            });
        }

        const booking = await Booking.exists({
            trip: trip._id
        });

        if (
            booking ||
            !['scheduled', 'cancelled'].includes(trip.status)
        ) {
            return res.status(409).json({
                success: false,
                message: 'Không thể xóa chuyến đã có lịch sử'
            });
        }

        await trip.deleteOne();

        res.status(200).json({
            success: true,
            message: 'Xóa chuyến xe thành công'
        });

    } catch (error) {
        next(error);
    }
};
