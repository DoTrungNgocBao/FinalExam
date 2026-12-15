const mongoose = require('mongoose');

const vehicleSchema = new mongoose.Schema({
    plateNumber: {
        type: String,
        required: true,
        unique: true,
        uppercase: true,
        trim: true
    },
    name: {
        type: String,
        required: true
    },
    type: {
        type: String,
        enum: ['minibus', 'bus', 'limousine'],
        default: 'minibus'
    },
    capacity: {
        type: Number,
        required: true,
        min: 1,
        validate: Number.isInteger
    },
    image: {
        type: String,
        default: ''
    },
    status: {
        type: String,
        enum: ['available', 'maintenance', 'inactive'],
        default: 'available'
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('Vehicle', vehicleSchema);