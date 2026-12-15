const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
    bookingCode: {
        type: String,
        required: true,
        unique: true
    },
    passenger: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    trip: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Trip',
        required: true
    },
    pickupStop: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Stop',
        required: true
    },
    quantity: {
        type: Number,
        default: 1,
        min: 1,
        validate: Number.isInteger
    },
    totalPrice: {
        type: Number,
        required: true,
        min: 0
    },
    status: {
        type: String,
        enum: [
            'confirmed',
            'boarded',
            'completed',
            'cancelled'
        ],
        default: 'confirmed'
    },
    note: {
        type: String,
        default: ''
    },
    boardedAt: {
        type: Date,
        default: null
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('Booking', bookingSchema);