
const express = require('express');
const router = express.Router();

const stopController = require(
    '../controllers/stopController'
);

const {
    protect,
    authorize
} = require('../middleware/auth');

// LẤY DANH SÁCH
router.get(
    '/',
    protect,
    stopController.getStops
);

// CHI TIẾT
router.get(
    '/:id',
    protect,
    stopController.getStop
);

// THÊM ĐIỂM ĐÓN
router.post(
    '/',
    protect,
    authorize('admin'),
    stopController.createStop
);

// SỬA ĐIỂM ĐÓN
router.put(
    '/:id',
    protect,
    authorize('admin'),
    stopController.updateStop
);

// XÓA ĐIỂM ĐÓN
router.delete(
    '/:id',
    protect,
    authorize('admin'),
    stopController.deleteStop
);

module.exports = router;
