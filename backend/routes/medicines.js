const express = require('express');

const router = express.Router();

const {
    getMedicines,
    addMedicine,
    deleteMedicine,
    updateMedicine
} = require('../controllers/medicinesController');

router.get('/', getMedicines);

router.post('/', addMedicine);

router.delete('/:id', deleteMedicine);

router.put('/:id', updateMedicine);

module.exports = router;