const pool = require('../config/db');

const getDailyReport = async (req, res) => {
  try {
    const connection = await pool.getConnection();
    
    const [suppliers] = await connection.query(`
      SELECT COUNT(*) as count, DATE(created_at) as date FROM supplier 
      WHERE DATE(created_at) = CURDATE() GROUP BY DATE(created_at)
    `);
    
    const [shipments] = await connection.query(`
      SELECT COUNT(*) as count, shipmentStatus, DATE(shipmentDate) as date FROM shipment 
      WHERE DATE(shipmentDate) = CURDATE() GROUP BY shipmentStatus, DATE(shipmentDate)
    `);
    
    const [deliveries] = await connection.query(`
      SELECT COUNT(*) as count, deliveryStatus, DATE(deliveryDate) as date FROM delivery 
      WHERE DATE(deliveryDate) = CURDATE() GROUP BY deliveryStatus, DATE(deliveryDate)
    `);
    
    connection.release();
    
    res.json({
      date: new Date().toISOString().split('T')[0],
      suppliers: suppliers[0] || { count: 0 },
      shipments: shipments,
      deliveries: deliveries
    });
  } catch (error) {
    console.error('Error fetching daily report:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const getWeeklyReport = async (req, res) => {
  try {
    const connection = await pool.getConnection();
    
    const [suppliers] = await connection.query(`
      SELECT COUNT(*) as count, WEEK(created_at) as week FROM supplier 
      WHERE YEAR(created_at) = YEAR(CURDATE()) AND WEEK(created_at) = WEEK(CURDATE())
      GROUP BY WEEK(created_at)
    `);
    
    const [shipments] = await connection.query(`
      SELECT COUNT(*) as count, shipmentStatus, WEEK(shipmentDate) as week FROM shipment 
      WHERE YEAR(shipmentDate) = YEAR(CURDATE()) AND WEEK(shipmentDate) = WEEK(CURDATE())
      GROUP BY shipmentStatus, WEEK(shipmentDate)
    `);
    
    const [deliveries] = await connection.query(`
      SELECT COUNT(*) as count, deliveryStatus, WEEK(deliveryDate) as week FROM delivery 
      WHERE YEAR(deliveryDate) = YEAR(CURDATE()) AND WEEK(deliveryDate) = WEEK(CURDATE())
      GROUP BY deliveryStatus, WEEK(deliveryDate)
    `);
    
    connection.release();
    
    const now = new Date();
    const year = now.getFullYear();
    const date = new Date(year, 0, 1);
    const weekNum = Math.ceil((((now - date) / 86400000) + date.getDay() + 1) / 7);
    
    res.json({
      week: `Week ${weekNum}`,
      suppliers: suppliers[0] || { count: 0 },
      shipments: shipments,
      deliveries: deliveries
    });
  } catch (error) {
    console.error('Error fetching weekly report:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const getMonthlyReport = async (req, res) => {
  try {
    const connection = await pool.getConnection();
    
    const [suppliers] = await connection.query(`
      SELECT COUNT(*) as count, MONTH(created_at) as month FROM supplier 
      WHERE YEAR(created_at) = YEAR(CURDATE()) AND MONTH(created_at) = MONTH(CURDATE())
      GROUP BY MONTH(created_at)
    `);
    
    const [shipments] = await connection.query(`
      SELECT COUNT(*) as count, shipmentStatus, MONTH(shipmentDate) as month FROM shipment 
      WHERE YEAR(shipmentDate) = YEAR(CURDATE()) AND MONTH(shipmentDate) = MONTH(CURDATE())
      GROUP BY shipmentStatus, MONTH(shipmentDate)
    `);
    
    const [deliveries] = await connection.query(`
      SELECT COUNT(*) as count, deliveryStatus, MONTH(deliveryDate) as month FROM delivery 
      WHERE YEAR(deliveryDate) = YEAR(CURDATE()) AND MONTH(deliveryDate) = MONTH(CURDATE())
      GROUP BY deliveryStatus, MONTH(deliveryDate)
    `);
    
    connection.release();
    
    const monthNames = ['January', 'February', 'March', 'April', 'May', 'June',
                       'July', 'August', 'September', 'October', 'November', 'December'];
    const currentMonth = monthNames[new Date().getMonth()];
    
    res.json({
      month: currentMonth,
      suppliers: suppliers[0] || { count: 0 },
      shipments: shipments,
      deliveries: deliveries
    });
  } catch (error) {
    console.error('Error fetching monthly report:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = { getDailyReport, getWeeklyReport, getMonthlyReport };
