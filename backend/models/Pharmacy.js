const mongoose = require('mongoose');

const pharmacySchema = new mongoose.Schema({
    medicationName: {
        type: String,
        required: true
    },
    manufacturer: {
        type: String,
        required: true
    },
    stockQuantity: {
        type: Number,
        required: true,
        min: 0
    },
    unitPrice: {
        type: Number,
        required: true,
        min: 0
    },
    expiryDate: {
        type: Date,
        required: true
    },
    category: {
        type: String,
        required: true
    },
    lastUpdated: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Pharmacy', pharmacySchema);