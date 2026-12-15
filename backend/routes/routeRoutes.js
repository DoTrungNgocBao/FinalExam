
const express = require('express');
const router = express.Router();

const routeController = require(
    '../controllers/routeController'
);

const {
    protect,
    authorize
} = require('../middleware/auth');

// XEM DANH SÁCH
router.get(
    '/',
    protect,
    routeController.getRoutes
);

// XEM CHI TIẾT
router.get(
    '/:id',
    protect,
    routeController.getRoute
);

// THÊM TUYẾN
router.post(
    '/',
    protect,
    authorize('admin'),
    routeController.createRoute
);

// SỬA TUYẾN
router.put(
    '/:id',
    protect,
    authorize('admin'),
    routeController.updateRoute
);

// XÓA TUYẾN
router.delete(
    '/:id',
    protect,
    authorize('admin'),
    routeController.deleteRoute
);

module.exports = router;
