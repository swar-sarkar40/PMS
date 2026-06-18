const express = require('express');

const router = express.Router();

const {
    createBill,
    generateBill
} = require('../controllers/billingController');

router.post('/', createBill);
router.post('/generate', generateBill);

module.exports = router;