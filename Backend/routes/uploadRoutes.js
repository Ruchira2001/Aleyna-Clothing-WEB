const express = require('express');
const router = express.Router();
const upload = require('../middleware/upload');
const { uploadFile } = require('../controllers/uploadController');
const { protect, optionalAuth } = require('../middleware/auth');

router.post('/', optionalAuth, upload.single('image'), uploadFile);
router.post('/multiple', optionalAuth, upload.array('images', 8), uploadFile);

module.exports = router;

