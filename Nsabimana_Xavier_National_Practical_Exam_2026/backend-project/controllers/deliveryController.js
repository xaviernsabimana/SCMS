const pool = require('../config/db');

const getDeliveries = async (req, res) => {
  try {
    const connection = await pool.getConnection();
    const [rows] = await connection.query(`
      SELECT d.*, s.shipmentNumber, s.destination
      FROM delivery d
      LEFT JOIN shipment s ON d.shipmentNumber = s.shipmentNumber
    `);
    connection.release();
    res.json(rows);
  } catch (error) {
    console.error('Error fetching deliveries:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const createDelivery = async (req, res) => {
  try {
    const { deliveryCode, deliveryDate, quantityDelivered, deliveryStatus, shipmentNumber } = req.body;

    if (!deliveryCode || !deliveryDate || !quantityDelivered || !shipmentNumber) {
      return res.status(400).json({ message: 'All delivery fields are required' });
    }

    const connection = await pool.getConnection();
    await connection.query(
      'INSERT INTO delivery (deliveryCode, deliveryDate, quantityDelivered, deliveryStatus, shipmentNumber) VALUES (?, ?, ?, ?, ?)',
      [deliveryCode, deliveryDate, quantityDelivered, deliveryStatus || 'Success', shipmentNumber]
    );
    connection.release();

    res.status(201).json({ message: 'Delivery created successfully' });
  } catch (error) {
    console.error('Error creating delivery:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const updateDelivery = async (req, res) => {
  try {
    const { deliveryCode } = req.params;
    const { deliveryDate, quantityDelivered, deliveryStatus, shipmentNumber } = req.body;

    const connection = await pool.getConnection();
    await connection.query(
      'UPDATE delivery SET deliveryDate = ?, quantityDelivered = ?, deliveryStatus = ?, shipmentNumber = ? WHERE deliveryCode = ?',
      [deliveryDate, quantityDelivered, deliveryStatus, shipmentNumber, deliveryCode]
    );
    connection.release();

    res.json({ message: 'Delivery updated successfully' });
  } catch (error) {
    console.error('Error updating delivery:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const deleteDelivery = async (req, res) => {
  try {
    const { deliveryCode } = req.params;

    const connection = await pool.getConnection();
    await connection.query('DELETE FROM delivery WHERE deliveryCode = ?', [deliveryCode]);
    connection.release();

    res.json({ message: 'Delivery deleted successfully' });
  } catch (error) {
    console.error('Error deleting delivery:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = { getDeliveries, createDelivery, updateDelivery, deleteDelivery };
