const express = require('express');
const router = express.Router();
const newsletterController = require('../controllers/newsletterController');
const { protect, restrictTo } = require('../middleware/auth');

// Public route: Subscribe to newsletter
router.post('/subscribe', newsletterController.subscribe);

// Admin-only routes: view subscribers, delete subscriber
router.get(
  '/subscribers',
  protect,
  restrictTo('admin', 'Super Administrator'),
  newsletterController.getSubscribers
);

router.delete(
  '/subscribers/:id',
  protect,
  restrictTo('admin', 'Super Administrator'),
  newsletterController.deleteSubscriber
);

module.exports = router;

