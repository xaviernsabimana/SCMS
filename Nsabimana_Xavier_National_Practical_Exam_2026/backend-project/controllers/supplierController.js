const pool = require('../config/db');

const getSuppliers = async (req, res) => {
  try {
    const connection = await pool.getConnection();
    const [rows] = await connection.query('SELECT * FROM supplier');
    connection.release();
    res.json(rows);
  } catch (error) {
    console.error('Error fetching suppliers:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const createSupplier = async (req, res) => {
  try {
    const { supplierCode, supplierName, telephone, address, email } = req.body;

    if (!supplierCode || !supplierName) {
      return res.status(400).json({ message: 'Supplier code and name are required' });
    }

    const connection = await pool.getConnection();
    await connection.query(
      'INSERT INTO supplier (supplierCode, supplierName, telephone, address, email) VALUES (?, ?, ?, ?, ?)',
      [supplierCode, supplierName, telephone, address, email]
    );
    connection.release();

    res.status(201).json({ message: 'Supplier created successfully' });
  } catch (error) {
    console.error('Error creating supplier:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = { getSuppliers, createSupplier };
