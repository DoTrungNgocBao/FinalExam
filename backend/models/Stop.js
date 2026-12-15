const mongoose = require('mongoose');

const stopSchema = new mongoose.Schema({
    route: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Route',
        required: true
    },
    name: {
        type: String,
        required: true
    },
    address: {
        type: String,
        required: true
    },
    order: {
        type: Number,
        required: true,
        min: 1
    },
    offsetMinutes: {
        type: Number,
        default: 0,
        min: 0
    },
    active: {
        type: Boolean,
        default: true
    }
}, {
    timestamps: true
});

stopSchema.index(
    { route: 1, order: 1 },
    { unique: true }
);

module.exports = mongoose.model('Stop', stopSchema);