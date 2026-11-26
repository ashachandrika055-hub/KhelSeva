
const mongoose = require('mongoose');

const activitySchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },

    sport: {
        type: String,
        required: true,
        trim: true
    },

    activityType: {
        type: String,
        required: true,
        trim: true
    },

    durationMinutes: {
        type: Number,
        required: true,
        min: 1
    },

    points: {
        type: Number,
        default: 0
    },

    activityDate: {
        type: Date,
        default: Date.now
    }

}, { timestamps: true });

module.exports = mongoose.model('Activity', activitySchema);
