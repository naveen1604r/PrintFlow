
const db = require('../config/db');

const createContactMessage = async (req, res) => {
  try {
    const { name, email, phone, subject, message } = req.body;

    if (!name || !email || !phone || !subject || !message) {
      return res.status(400).json({
        success: false,
        message: 'All fields are required.',
      });
    }

    const sql = `
      INSERT INTO contact_messages
      (name, email, phone, subject, message)
      VALUES (?, ?, ?, ?, ?)
    `;

    const values = [
      name.trim(),
      email.trim(),
      phone.trim(),
      subject.trim(),
      message.trim(),
    ];

    const [result] = await db.execute(sql, values);

    return res.status(201).json({
      success: true,
      message: 'Your message has been submitted successfully.',
      messageId: result.insertId,
    });
  } catch (error) {
    console.error('Contact form error:', error);

    return res.status(500).json({
      success: false,
      message: 'Unable to submit your message. Please try again.',
    });
  }
};

module.exports = { createContactMessage };
