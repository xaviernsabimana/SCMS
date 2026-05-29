const express = require('express');
const router = express.Router();
const { getShipments, createShipment, updateShipment, deleteShipment } = require('../controllers/shipmentController');

router.get('/', getShipments);
router.post('/', createShipment);
router.put('/:shipmentNumber', updateShipment);
router.delete('/:shipmentNumber', deleteShipment);

module.exports = router;
