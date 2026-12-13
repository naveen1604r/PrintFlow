
const express = require('express');
const router = express.Router();

const {
  createOrder,
  trackOrder,
} = require('../controllers/orderController');

const upload = require('../middleware/upload');

// Upload customer artwork
router.post('/upload-artwork', upload.single('artwork'), (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'Please select an artwork file.',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Artwork uploaded successfully.',
      artworkName: req.file.originalname,
      artworkPath: `/uploads/${req.file.filename}`,
    });
  } catch (error) {
    console.error('Artwork upload error:', error.message);

    res.status(500).json({
      success: false,
      message: 'Artwork upload failed.',
    });
  }
});

// Create new order
router.post('/', createOrder);

// Track order
router.post('/track', trackOrder);

module.exports = router;
