
const db = require('./config/db');
const express = require('express');
const cors = require('cors');
const path = require('path');

const orderRoutes = require('./routes/orderRoutes');
const contactRoutes = require('./routes/contactRoutes');

require('dotenv').config();

const app = express();

app.use(cors({
  origin: process.env.CLIENT_URL || 'https://print-flow-nu.vercel.app',
}));

app.use(express.json());

// Allow access to uploaded artwork files
app.use(
  '/uploads',
  express.static(path.join(__dirname, 'uploads'))
);

// Order API routes
app.use('/api/orders', orderRoutes);

// Contact API routes
app.use('/api/contact', contactRoutes);

// Test API
app.get('/', (req, res) => {
  res.json({
    message: 'PrintFlow Backend is running!',
  });
});

// Database test
app.get('/api/db-test', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT 1 AS result');

    res.json({
      success: true,
      message: 'PrintFlow MySQL connected successfully!',
      data: rows,
    });
  } catch (error) {
    console.error('Database Error:', error.message);

    res.status(500).json({
      success: false,
      message: 'Database connection failed',
    });
  }
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`PrintFlow server running on port ${PORT}`);
});
