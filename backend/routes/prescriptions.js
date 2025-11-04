const express = require('express');
const router = express.Router();
const Prescription = require('../models/Prescription');

// Get all prescriptions
router.get('/', async (req, res) => {
    try {
        const prescriptions = await Prescription.find();
        res.json(prescriptions);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Get single prescription
router.get('/:id', async (req, res) => {
    try {
        const prescription = await Prescription.findById(req.params.id);
        if (prescription) {
            res.json(prescription);
        } else {
            res.status(404).json({ message: 'Prescription not found' });
        }
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Create prescription
router.post('/', async (req, res) => {
    const prescription = new Prescription({
        patientName: req.body.patientName,
        patientAge: req.body.patientAge,
        medication: req.body.medication,
        dosage: req.body.dosage,
        frequency: req.body.frequency,
        prescribedBy: req.body.prescribedBy
    });

    try {
        const newPrescription = await prescription.save();
        res.status(201).json(newPrescription);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// Update prescription
router.patch('/:id', async (req, res) => {
    try {
        const prescription = await Prescription.findById(req.params.id);
        if (!prescription) {
            return res.status(404).json({ message: 'Prescription not found' });
        }

        Object.keys(req.body).forEach(key => {
            if (prescription[key] !== undefined) {
                prescription[key] = req.body[key];
            }
        });

        const updatedPrescription = await prescription.save();
        res.json(updatedPrescription);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// Delete prescription
router.delete('/:id', async (req, res) => {
    try {
        const prescription = await Prescription.findById(req.params.id);
        if (!prescription) {
            return res.status(404).json({ message: 'Prescription not found' });
        }
        await prescription.remove();
        res.json({ message: 'Prescription deleted' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;