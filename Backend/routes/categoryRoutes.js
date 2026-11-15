const express = require('express');
const router = express.Router();
const {
  getCategories,
  getCategoryById,
  createCategory,
  updateCategory,
  deleteCategory
} = require('../controllers/categoryController');
const { protect, restrictTo } = require('../middleware/auth');

router.get('/', getCategories);
router.get('/:id', getCategoryById);

// Admin-protected routes
router.post('/', protect, restrictTo('admin', 'Super Administrator'), createCategory);
router.put('/:id', protect, restrictTo('admin', 'Super Administrator'), updateCategory);
router.delete('/:id', protect, restrictTo('admin', 'Super Administrator'), deleteCategory);

module.exports = router;

