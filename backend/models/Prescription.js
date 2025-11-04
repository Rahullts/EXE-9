const mongoose = require('mongoose');

const prescriptionSchema = new mongoose.Schema({
    patientName: {
        type: String,
        required: true
    },
    patientAge: {
        type: Number,
        required: true
    },
    medication: {
        type: String,
        required: true
    },
    dosage: {
        type: String,
        required: true
    },
    frequency: {
        type: String,
        required: true
    },
    prescribedBy: {
        type: String,
        required: true
    },
    prescriptionDate: {
        type: Date,
        default: Date.now
    },
    status: {
        type: String,
        enum: ['pending', 'filled', 'cancelled'],
        default: 'pending'
    }
});

module.exports = mongoose.model('Prescription', prescriptionSchema);