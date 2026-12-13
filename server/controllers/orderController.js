
const db = require('../config/db');

// Create new order
const createOrder = async (req, res) => {
  let connection;

  try {
    const {
      name,
      phone,
      email,
      address,
      deliveryMethod,
      items,
      totalAmount,
    } = req.body;

    // Validate required fields
    if (
      !name ||
      !phone ||
      !address ||
      !deliveryMethod ||
      !items ||
      items.length === 0 ||
      totalAmount === undefined
    ) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all required order details.',
      });
    }

    connection = await db.getConnection();

    await connection.beginTransaction();

    // Generate unique order number
    const orderNumber = `PF-${Date.now()}`;

    // Insert order details
    const [orderResult] = await connection.query(
      `INSERT INTO orders
      (
        order_number,
        customer_name,
        phone,
        email,
        address,
        delivery_method,
        total_amount
      )
      VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [
        orderNumber,
        name,
        phone,
        email || null,
        address,
        deliveryMethod,
        totalAmount,
      ]
    );

    const orderId = orderResult.insertId;

    // Insert order items
    for (const item of items) {
      await connection.query(
        `INSERT INTO order_items
        (
          order_id,
          product_name,
          size,
          material,
          quantity,
          line_total,
          artwork_name,
          artwork_path
        )
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          orderId,
          item.name,
          item.size,
          item.material,
          item.quantity,
          item.price,
          item.artworkName || null,
          item.artworkPath || null,
        ]
      );
    }

    await connection.commit();

    return res.status(201).json({
      success: true,
      message: 'Order placed successfully.',
      orderNumber,
    });

  } catch (error) {
    if (connection) {
      await connection.rollback();
    }

    console.error('Create Order Error:', error.message);

    return res.status(500).json({
      success: false,
      message: 'Unable to place order.',
    });

  } finally {
    if (connection) {
      connection.release();
    }
  }
};


// Track order using order number and phone number
const trackOrder = async (req, res) => {
  try {
    const { orderNumber, phone } = req.body;

    if (!orderNumber || !phone) {
      return res.status(400).json({
        success: false,
        message: 'Please enter order number and phone number.',
      });
    }

    // Find order
    const [orders] = await db.query(
      `SELECT *
       FROM orders
       WHERE order_number = ?
       AND phone = ?`,
      [orderNumber, phone]
    );

    if (orders.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Order not found. Please check your details.',
      });
    }

    const order = orders[0];

    // Find order items
    const [items] = await db.query(
      `SELECT
        product_name,
        size,
        material,
        quantity,
        line_total,
        artwork_name,
        artwork_path
       FROM order_items
       WHERE order_id = ?`,
      [order.id]
    );

    return res.status(200).json({
      success: true,
      order: {
        ...order,
        items,
      },
    });

  } catch (error) {
    console.error('Track Order Error:', error.message);

    return res.status(500).json({
      success: false,
      message: 'Unable to track order.',
    });
  }
};


module.exports = {
  createOrder,
  trackOrder,
};
