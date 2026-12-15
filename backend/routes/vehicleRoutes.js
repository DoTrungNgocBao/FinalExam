
const express = require('express');
const router = express.Router();

const vehicleController = require(
    '../controllers/vehicleController'
);

const {
    protect,
    authorize
} = require('../middleware/auth');

// BẢO VỆ TOÀN BỘ API PHƯƠNG TIỆN
router.use(protect);
router.use(authorize('admin'));

// DANH SÁCH
router.get(
    '/',
    vehicleController.getVehicles
);

// CHI TIẾT
router.get(
    '/:id',
    vehicleController.getVehicle
);

// THÊM
router.post(
    '/',
    vehicleController.createVehicle
);

// SỬA
router.put(
    '/:id',
    vehicleController.updateVehicle
);

// XÓA
router.delete(
    '/:id',
    vehicleController.deleteVehicle
);

module.exports = router;
