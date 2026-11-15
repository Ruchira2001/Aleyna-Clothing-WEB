// @desc    Upload single or multiple image files
// @route   POST /api/upload
// @access  Private/Admin or Public
exports.uploadFile = (req, res) => {
  if (!req.file && (!req.files || req.files.length === 0)) {
    return res.status(400).json({
      success: false,
      message: 'Please select an image file to upload'
    });
  }

  if (req.file) {
    const fileUrl = `/uploads/${req.file.filename}`;
    return res.status(200).json({
      success: true,
      url: fileUrl,
      filename: req.file.filename
    });
  }

  if (req.files) {
    const urls = req.files.map(f => `/uploads/${f.filename}`);
    return res.status(200).json({
      success: true,
      urls
    });
  }
};

