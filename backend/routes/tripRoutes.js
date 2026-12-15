
const express = require('express');
const router = express.Router();

const tripController = require(
    '../controllers/tripController'
);

const {
    protect,
    authorize
} = require('../middleware/auth');

router.use(protect);

// XEM DANH SÁCH
router.get(
    '/',
    tripController.getTrips
);

// XEM CHI TIẾT
router.get(
    '/:id',
    tripController.getTrip
);

// TẠO CHUYẾN
router.post(
    '/',
    authorize('admin'),
    tripController.createTrip
);

// SỬA CHUYẾN
router.put(
    '/:id',
    authorize('admin'),
    tripController.updateTrip
);

// CẬP NHẬT TRẠNG THÁI
router.put(
    '/:id/status',
    authorize('admin', 'driver'),
    tripController.updateStatus
);

// XÓA CHUYẾN
router.delete(
    '/:id',
    authorize('admin'),
    tripController.deleteTrip
);

module.exports = router;
