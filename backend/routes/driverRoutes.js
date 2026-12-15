
const express = require('express');
const router = express.Router();

const driverController = require(
    '../controllers/driverController'
);

const {
    protect,
    authorize
} = require('../middleware/auth');

// BẢO VỆ API
router.use(protect);
router.use(authorize('admin'));

// DANH SÁCH TÀI XẾ
router.get(
    '/',
    driverController.getDrivers
);

// CHI TIẾT TÀI XẾ
router.get(
    '/:id',
    driverController.getDriver
);

// THÊM TÀI XẾ
router.post(
    '/',
    driverController.createDriver
);

// CẬP NHẬT TÀI XẾ
router.put(
    '/:id',
    driverController.updateDriver
);

// XÓA TÀI XẾ
router.delete(
    '/:id',
    driverController.deleteDriver
);

module.exports = router;
