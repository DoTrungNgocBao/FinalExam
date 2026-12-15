
const Route = require('../models/Route');
const Stop = require('../models/Stop');
const Trip = require('../models/Trip');

const escapeRegex = (value) =>
    value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const allowedFields = [
    'code',
    'name',
    'origin',
    'destination',
    'distance',
    'duration',
    'price',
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

// LẤY DANH SÁCH TUYẾN ĐƯỜNG
exports.getRoutes = async (req, res, next) => {
    try {
        const filter = {};

        if (req.user.role !== 'admin') {
            filter.active = true;
        } else if (req.query.active === 'true') {
            filter.active = true;
        } else if (req.query.active === 'false') {
            filter.active = false;
        }

        if (req.query.search) {
            const keyword = new RegExp(
                escapeRegex(String(req.query.search)),
                'i'
            );

            filter.$or = [
                { code: keyword },
                { name: keyword },
                { origin: keyword },
                { destination: keyword }
            ];
        }

        const routes = await Route.find(filter)
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: routes.length,
            data: routes
        });

    } catch (error) {
        next(error);
    }
};

// XEM CHI TIẾT TUYẾN
exports.getRoute = async (req, res, next) => {
    try {
        const route = await Route.findById(req.params.id);

        if (!route ||
            (!route.active && req.user.role !== 'admin')) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy tuyến đường'
            });
        }

        res.status(200).json({
            success: true,
            data: route
        });

    } catch (error) {
        next(error);
    }
};

// THÊM TUYẾN ĐƯỜNG
exports.createRoute = async (req, res, next) => {
    try {
        const route = await Route.create(
            getInput(req.body)
        );

        res.status(201).json({
            success: true,
            message: 'Thêm tuyến đường thành công',
            data: route
        });

    } catch (error) {
        next(error);
    }
};

// CẬP NHẬT TUYẾN ĐƯỜNG
exports.updateRoute = async (req, res, next) => {
    try {
        const route = await Route.findByIdAndUpdate(
            req.params.id,
            getInput(req.body),
            {
                new: true,
                runValidators: true
            }
        );

        if (!route) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy tuyến đường'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Cập nhật tuyến đường thành công',
            data: route
        });

    } catch (error) {
        next(error);
    }
};

// XÓA TUYẾN ĐƯỜNG
exports.deleteRoute = async (req, res, next) => {
    try {
        const route = await Route.findById(req.params.id);

        if (!route) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy tuyến đường'
            });
        }

        const [stop, trip] = await Promise.all([
            Stop.exists({ route: route._id }),
            Trip.exists({ route: route._id })
        ]);

        if (stop || trip) {
            return res.status(409).json({
                success: false,
                message: 'Tuyến đang có điểm đón hoặc chuyến xe, không thể xóa'
            });
        }

        await route.deleteOne();

        res.status(200).json({
            success: true,
            message: 'Xóa tuyến đường thành công'
        });

    } catch (error) {
        next(error);
    }
};
