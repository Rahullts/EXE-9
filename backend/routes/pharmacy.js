const express = require('express');
const router = express.Router();
const Pharmacy = require('../models/Pharmacy');

// Get all medications
router.get('/', async (req, res) => {
    try {
        const medications = await Pharmacy.find();
        res.json(medications);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Get single medication
router.get('/:id', async (req, res) => {
    try {
        const medication = await Pharmacy.findById(req.params.id);
        if (medication) {
            res.json(medication);
        } else {
            res.status(404).json({ message: 'Medication not found' });
        }
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Add new medication
router.post('/', async (req, res) => {
    const medication = new Pharmacy({
        medicationName: req.body.medicationName,
        manufacturer: req.body.manufacturer,
        stockQuantity: req.body.stockQuantity,
        unitPrice: req.body.unitPrice,
        expiryDate: req.body.expiryDate,
        category: req.body.category
    });

    try {
        const newMedication = await medication.save();
        res.status(201).json(newMedication);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// Update medication
router.patch('/:id', async (req, res) => {
    try {
        const medication = await Pharmacy.findById(req.params.id);
        if (!medication) {
            return res.status(404).json({ message: 'Medication not found' });
        }

        Object.keys(req.body).forEach(key => {
            if (medication[key] !== undefined) {
                medication[key] = req.body[key];
            }
        });

        const updatedMedication = await medication.save();
        res.json(updatedMedication);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// Delete medication
router.delete('/:id', async (req, res) => {
    try {
        const medication = await Pharmacy.findById(req.params.id);
        if (!medication) {
            return res.status(404).json({ message: 'Medication not found' });
        }
        await medication.remove();
        res.json({ message: 'Medication deleted' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;