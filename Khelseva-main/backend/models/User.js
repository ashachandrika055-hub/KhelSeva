
const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    firstName: {
        type: String,
        required: true,
        trim: true
    },

    lastName: {
        type: String,
        required: true,
        trim: true
    },

    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },

    mobileNumber: {
        type: String,
        required: true,
        trim: true
    },

    passwordHash: {
        type: String,
        required: true
    },

    state: { type: String, default: '' },
    city: { type: String, default: '' },
    language: { type: String, default: '' },
    weight: { type: String, default: '' },
    height: { type: Number },
    medical: { type: String, default: '' },
    sport: { type: String, default: '' },
    gender: { type: String, default: '' },
    age: { type: Number },

    rewardPoints: {
        type: Number,
        default: 0
    },

    completedAchievements: [{
        achievementId: {
            type: String,
            required: true
        },
        completedAt: {
            type: Date,
            default: Date.now
        }
    }]

}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);
