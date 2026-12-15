
const express = require('express');
const router = express.Router();

const bookingController = require(
    '../controllers/bookingController'
);

const {
    protect,
    authorize
} = require('../middleware/auth');

router.use(protect);

// DANH SÁCH VÉ
router.get(
    '/',
    bookingController.getBookings
);

// CHI TIẾT VÉ
router.get(
    '/:id',
    bookingController.getBooking
);

// ĐẶT VÉ
router.post(
    '/',
    authorize('passenger'),
    bookingController.createBooking
);

// ĐỔI ĐIỂM ĐÓN
router.put(
    '/:id',
    authorize('admin', 'passenger'),
    bookingController.updateBooking
);

// HỦY VÉ
router.delete(
    '/:id',
    authorize('admin', 'passenger'),
    bookingController.cancelBooking
);

// XÁC NHẬN LÊN XE
router.put(
    '/:id/board',
    authorize('admin', 'driver'),
    bookingController.boardBooking
);

// HOÀN THÀNH VÉ
router.put(
    '/:id/complete',
    authorize('admin', 'driver'),
    bookingController.completeBooking
);

module.exports = router;
