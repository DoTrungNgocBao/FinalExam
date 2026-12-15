const mongoose = require('mongoose');

const tripSchema = new mongoose.Schema({
    route: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Route',
        required: true
    },
    vehicle: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Vehicle',
        required: true
    },
    driver: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    departureTime: {
        type: Date,
        required: true
    },
    arrivalTime: {
        type: Date,
        required: true,
        validate: {
            validator: function(value) {
                return value > this.departureTime;
            },
            message: 'Giờ đến phải sau giờ khởi hành'
        }
    },
    capacity: {
        type: Number,
        required: true,
        min: 1,
        validate: Number.isInteger
    },
    bookedSeats: {
        type: Number,
        default: 0,
        min: 0
    },
    price: {
        type: Number,
        required: true,
        min: 0
    },
    status: {
        type: String,
        enum: [
            'scheduled',
            'departed',
            'completed',
            'cancelled'
        ],
        default: 'scheduled'
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('Trip', tripSchema);