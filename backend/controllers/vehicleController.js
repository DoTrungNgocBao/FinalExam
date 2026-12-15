
const Vehicle = require('../models/Vehicle');
const Trip = require('../models/Trip');

const allowedFields = [
    'plateNumber',
    'name',
    'type',
    'capacity',
    'image',
    'status'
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

const escapeRegex = (value) =>
    value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// LẤY DANH SÁCH PHƯƠNG TIỆN
exports.getVehicles = async (req, res, next) => {
    try {
        const filter = {};

        if (req.query.status) {
            filter.status = String(req.query.status);
        }

        if (req.query.type) {
            filter.type = String(req.query.type);
        }

        if (req.query.search) {
            const keyword = new RegExp(
                escapeRegex(String(req.query.search)),
                'i'
            );

            filter.$or = [
                { name: keyword },
                { plateNumber: keyword }
            ];
        }

        const vehicles = await Vehicle.find(filter)
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: vehicles.length,
            data: vehicles
        });

    } catch (error) {
        next(error);
    }
};

// CHI TIẾT PHƯƠNG TIỆN
exports.getVehicle = async (req, res, next) => {
    try {
        const vehicle = await Vehicle.findById(
            req.params.id
        );

        if (!vehicle) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy phương tiện'
            });
        }

        res.status(200).json({
            success: true,
            data: vehicle
        });

    } catch (error) {
        next(error);
    }
};

// THÊM PHƯƠNG TIỆN
exports.createVehicle = async (req, res, next) => {
    try {
        const data = getInput(req.body);

        if (
            typeof data.plateNumber !== 'string' ||
            !data.plateNumber.trim() ||
            typeof data.name !== 'string' ||
            !data.name.trim() ||
            !Number.isInteger(data.capacity) ||
            data.capacity < 1
        ) {
            return res.status(400).json({
                success: false,
                message: 'Thông tin phương tiện không hợp lệ'
            });
        }

        const vehicle = await Vehicle.create(data);

        res.status(201).json({
            success: true,
            message: 'Thêm phương tiện thành công',
            data: vehicle
        });

    } catch (error) {
        next(error);
    }
};

// CẬP NHẬT PHƯƠNG TIỆN
exports.updateVehicle = async (req, res, next) => {
    try {
        const vehicle = await Vehicle.findById(
            req.params.id
        );

        if (!vehicle) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy phương tiện'
            });
        }

        const data = getInput(req.body);

        if (
            data.capacity !== undefined &&
            (
                !Number.isInteger(data.capacity) ||
                data.capacity < 1
            )
        ) {
            return res.status(400).json({
                success: false,
                message: 'Số ghế không hợp lệ'
            });
        }

        const activeTrip = await Trip.exists({
            vehicle: vehicle._id,
            status: {
                $in: ['scheduled', 'departed']
            }
        });

        if (
            activeTrip &&
            (
                (
                    data.status !== undefined &&
                    data.status !== 'available'
                ) ||
                (
                    data.capacity !== undefined &&
                    data.capacity !== vehicle.capacity
                )
            )
        ) {
            return res.status(409).json({
                success: false,
                message: 'Xe đang được phân công chuyến'
            });
        }

        Object.assign(vehicle, data);

        await vehicle.save();

        res.status(200).json({
            success: true,
            message: 'Cập nhật phương tiện thành công',
            data: vehicle
        });

    } catch (error) {
        next(error);
    }
};

// XÓA PHƯƠNG TIỆN
exports.deleteVehicle = async (req, res, next) => {
    try {
        const vehicle = await Vehicle.findById(
            req.params.id
        );

        if (!vehicle) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy phương tiện'
            });
        }

        const trip = await Trip.exists({
            vehicle: vehicle._id
        });

        if (trip) {
            return res.status(409).json({
                success: false,
                message: 'Xe đã có lịch sử chuyến, không thể xóa'
            });
        }

        await vehicle.deleteOne();

        res.status(200).json({
            success: true,
            message: 'Xóa phương tiện thành công'
        });

    } catch (error) {
        next(error);
    }
};
