const express = require('express');
const router = express.Router();
const {
  getProducts,
  getBestsellers,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  bulkDeleteProducts
} = require('../controllers/productController');
const { protect, restrictTo } = require('../middleware/auth');

router.get('/', getProducts);
router.get('/bestsellers', getBestsellers);
router.get('/:id', getProductById);

// Admin-protected routes
router.post('/', protect, restrictTo('admin', 'Super Administrator'), createProduct);
router.put('/:id', protect, restrictTo('admin', 'Super Administrator'), updateProduct);
router.delete('/:id', protect, restrictTo('admin', 'Super Administrator'), deleteProduct);
router.post('/bulk-delete', protect, restrictTo('admin', 'Super Administrator'), bulkDeleteProducts);

module.exports = router;

