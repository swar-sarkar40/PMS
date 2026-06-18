const express = require('express');

const router = express.Router();

const {
    getPurchaseOrders
} = require('../controllers/purchaseController');

router.get('/', getPurchaseOrders);

module.exports =router;