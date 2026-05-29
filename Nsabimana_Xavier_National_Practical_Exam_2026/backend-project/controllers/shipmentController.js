const pool = require('../config/db');

const getShipments = async (req, res) => {
  try {
    const connection = await pool.getConnection();
    const [rows] = await connection.query(`
      SELECT s.*, sup.supplierName 
      FROM shipment s 
      LEFT JOIN supplier sup ON s.supplierCode = sup.supplierCode
    `);
    connection.release();
    res.json(rows);
  } catch (error) {
    console.error('Error fetching shipments:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const createShipment = async (req, res) => {
  try {
    const { shipmentNumber, shipmentDate, shipmentStatus, destination, supplierCode } = req.body;

    if (!shipmentNumber || !shipmentDate || !supplierCode) {
      return res.status(400).json({ message: 'Shipment number, date, and supplier code are required' });
    }

    const connection = await pool.getConnection();
    await connection.query(
      'INSERT INTO shipment (shipmentNumber, shipmentDate, shipmentStatus, destination, supplierCode) VALUES (?, ?, ?, ?, ?)',
      [shipmentNumber, shipmentDate, shipmentStatus || 'Pending', destination, supplierCode]
    );
    connection.release();

    res.status(201).json({ message: 'Shipment created successfully' });
  } catch (error) {
    console.error('Error creating shipment:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const updateShipment = async (req, res) => {
  try {
    const { shipmentNumber } = req.params;
    const { shipmentDate, shipmentStatus, destination, supplierCode } = req.body;

    const connection = await pool.getConnection();
    await connection.query(
      'UPDATE shipment SET shipmentDate = ?, shipmentStatus = ?, destination = ?, supplierCode = ? WHERE shipmentNumber = ?',
      [shipmentDate, shipmentStatus, destination, supplierCode, shipmentNumber]
    );
    connection.release();

    res.json({ message: 'Shipment updated successfully' });
  } catch (error) {
    console.error('Error updating shipment:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const deleteShipment = async (req, res) => {
  try {
    const { shipmentNumber } = req.params;

    const connection = await pool.getConnection();
    await connection.query('DELETE FROM shipment WHERE shipmentNumber = ?', [shipmentNumber]);
    connection.release();

    res.json({ message: 'Shipment deleted successfully' });
  } catch (error) {
    console.error('Error deleting shipment:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = { getShipments, createShipment, updateShipment, deleteShipment };
