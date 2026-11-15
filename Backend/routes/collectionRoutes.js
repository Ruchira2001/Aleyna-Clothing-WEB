const express = require('express');
const router = express.Router();
const {
  getCollections,
  getCollectionById,
  createCollection,
  updateCollection,
  deleteCollection
} = require('../controllers/collectionController');
const { protect, restrictTo } = require('../middleware/auth');

router.get('/', getCollections);
router.get('/:id', getCollectionById);

// Admin-protected routes
router.post('/', protect, restrictTo('admin', 'Super Administrator'), createCollection);
router.put('/:id', protect, restrictTo('admin', 'Super Administrator'), updateCollection);
router.delete('/:id', protect, restrictTo('admin', 'Super Administrator'), deleteCollection);

module.exports = router;

