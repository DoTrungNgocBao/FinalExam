
const Stop = require('../models/Stop');
const Route = require('../models/Route');
const Booking = require('../models/Booking');

const allowedFields = [
    'route',
    'name',
    'address',
    'order',
    'offsetMinutes',
    'active'
];

const getInput = (body) => {
    const data = {};

    for (const field of allowedFields) {
        if (body[field] !== undefined) {
            data[field] = body[field];
        }
    }

    return data;
};

const escapeRegex = (value) =>
    value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// LẤY DANH SÁCH ĐIỂM ĐÓN
exports.getStops = async (req, res, next) => {
    try {
        const filter = {};

        if (req.query.route) {
            filter.route = req.query.route;
        }

        if (req.user.role !== 'admin') {
            filter.active = true;

            const routes = await Route.find({
                active: true
            }).select('_id');

            const activeIds = routes.map(r => r._id);

            if (filter.route) {
                filter.$and = [
                    { route: filter.route },
                    { route: { $in: activeIds } }
                ];

                delete filter.route;
            } else {
                filter.route = { $in: activeIds };
            }
        }

        if (req.query.search) {
            const keyword = new RegExp(
                escapeRegex(String(req.query.search)),
                'i'
            );

            filter.$or = [
                { name: keyword },
                { address: keyword }
            ];
        }

        const stops = await Stop.find(filter)
            .populate('route', 'code name origin destination')
            .sort({ order: 1 });

        res.status(200).json({
            success: true,
            count: stops.length,
            data: stops
        });

    } catch (error) {
        next(error);
    }
};

// CHI TIẾT ĐIỂM ĐÓN
exports.getStop = async (req, res, next) => {
    try {
        const stop = await Stop.findById(req.params.id)
            .populate('route');

        if (!stop || (
            req.user.role !== 'admin' &&
            (!stop.active || !stop.route || !stop.route.active)
        )) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy điểm đón'
            });
        }

        res.status(200).json({
            success: true,
            data: stop
        });

    } catch (error) {
        next(error);
    }
};

// THÊM ĐIỂM ĐÓN
exports.createStop = async (req, res, next) => {
    try {
        const data = getInput(req.body);

        const route = await Route.findById(data.route);

        if (!route) {
            return res.status(400).json({
                success: false,
                message: 'Tuyến đường không tồn tại'
            });
        }

        if (!Number.isInteger(data.order) ||
            data.order < 1 ||
            !Number.isInteger(data.offsetMinutes ?? 0) ||
            (data.offsetMinutes ?? 0) < 0 ||
            (data.offsetMinutes ?? 0) > route.duration) {
            return res.status(400).json({
                success: false,
                message: 'Thứ tự hoặc thời gian đón không hợp lệ'
            });
        }

        const stop = await Stop.create(data);

        res.status(201).json({
            success: true,
            message: 'Thêm điểm đón thành công',
            data: stop
        });

    } catch (error) {
        next(error);
    }
};

// CẬP NHẬT ĐIỂM ĐÓN
exports.updateStop = async (req, res, next) => {
    try {
        const stop = await Stop.findById(req.params.id);

        if (!stop) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy điểm đón'
            });
        }

        const data = getInput(req.body);

        if (data.route &&
            String(data.route) !== String(stop.route)) {
            return res.status(400).json({
                success: false,
                message: 'Không được chuyển điểm đón sang tuyến khác'
            });
        }

        const route = await Route.findById(stop.route);

        if (!route) {
            return res.status(400).json({
                success: false,
                message: 'Tuyến đường không tồn tại'
            });
        }

        if (data.order !== undefined &&
            (!Number.isInteger(data.order) || data.order < 1)) {
            return res.status(400).json({
                success: false,
                message: 'Thứ tự điểm đón không hợp lệ'
            });
        }

        if (data.offsetMinutes !== undefined &&
            (!Number.isInteger(data.offsetMinutes) ||
            data.offsetMinutes < 0 ||
            data.offsetMinutes > route.duration)) {
            return res.status(400).json({
                success: false,
                message: 'Thời gian đón không hợp lệ'
            });
        }

        Object.assign(stop, data);

        await stop.save();

        res.status(200).json({
            success: true,
            message: 'Cập nhật điểm đón thành công',
            data: stop
        });

    } catch (error) {
        next(error);
    }
};

// XÓA ĐIỂM ĐÓN
exports.deleteStop = async (req, res, next) => {
    try {
        const stop = await Stop.findById(req.params.id);

        if (!stop) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy điểm đón'
            });
        }

        const booking = await Booking.exists({
            pickupStop: stop._id
        });

        if (booking) {
            return res.status(409).json({
                success: false,
                message: 'Điểm đón đã có vé đặt, không thể xóa'
            });
        }

        await stop.deleteOne();

        res.status(200).json({
            success: true,
            message: 'Xóa điểm đón thành công'
        });

    } catch (error) {
        next(error);
    }
};
