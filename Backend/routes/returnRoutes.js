const express = require('express');
const router = express.Router();
const {
  createReturn,
  getAllReturns,
  getReturnById,
  updateReturnStatus
} = require('../controllers/returnController');
const { protect, optionalAuth, restrictTo } = require('../middleware/auth');

router.post('/', optionalAuth, createReturn);
router.get('/', protect, restrictTo('admin', 'Super Administrator'), getAllReturns);
router.get('/:id', optionalAuth, getReturnById);
router.put('/:id/status', protect, restrictTo('admin', 'Super Administrator'), updateReturnStatus);

module.exports = router;

