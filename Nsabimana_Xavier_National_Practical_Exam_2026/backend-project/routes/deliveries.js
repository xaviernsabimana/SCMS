const express = require('express');
const router = express.Router();
const { getDeliveries, createDelivery, updateDelivery, deleteDelivery } = require('../controllers/deliveryController');

router.get('/', getDeliveries);
router.post('/', createDelivery);
router.put('/:deliveryCode', updateDelivery);
router.delete('/:deliveryCode', deleteDelivery);

module.exports = router;
