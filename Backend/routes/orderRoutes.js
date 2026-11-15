const express = require('express');
const router = express.Router();
const {
  createOrder,
  getAllOrders,
  getMyOrders,
  getOrderById,
  updateOrderStatus,
  updateDeliveryTracking
} = require('../controllers/orderController');
const { protect, optionalAuth, restrictTo } = require('../middleware/auth');

router.post('/', optionalAuth, createOrder);
router.get('/my-orders', optionalAuth, getMyOrders);
router.get('/', protect, restrictTo('admin', 'Super Administrator'), getAllOrders);
router.get('/:id', optionalAuth, getOrderById);
router.put('/:id/status', protect, restrictTo('admin', 'Super Administrator'), updateOrderStatus);
router.put('/:id/tracking', protect, restrictTo('admin', 'Super Administrator'), updateDeliveryTracking);

module.exports = router;

