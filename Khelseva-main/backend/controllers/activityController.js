
const Activity = require('../models/Activity');
const User = require('../models/User');

exports.addActivity = async (req, res) => {
    try {
        const userId = req.user?._id || req.user?.id;

        if (!userId) {
            return res.status(401).json({
                success: false,
                message: 'Please log in first.'
            });
        }

        const { sport, activityType, durationMinutes } = req.body;

        if (!sport || !activityType || !durationMinutes) {
            return res.status(400).json({
                success: false,
                message: 'Please provide sport, activity type, and duration.'
            });
        }

        const duration = Number(durationMinutes);

        if (!Number.isFinite(duration) || duration < 1 || duration > 600) {
            return res.status(400).json({
                success: false,
                message: 'Duration must be between 1 and 600 minutes.'
            });
        }

        // Server calculates points: 1 point per 10 minutes,
        // with a maximum of 30 points per activity.
        const points = Math.min(Math.floor(duration / 10), 30);

        const activity = await Activity.create({
            user: userId,
            sport,
            activityType,
            durationMinutes: duration,
            points
        });

        await User.findByIdAndUpdate(userId, {
            $inc: { rewardPoints: points }
        });

        res.status(201).json({
            success: true,
            message: 'Activity saved successfully!',
            activity,
            awardedPoints: points
        });

    } catch (error) {
        console.error('Activity error:', error);

        res.status(500).json({
            success: false,
            message: 'Unable to save activity.'
        });
    }
};

exports.getMyActivities = async (req, res) => {
    try {
        const userId = req.user?._id || req.user?.id;

        if (!userId) {
            return res.status(401).json({
                success: false,
                message: 'Please log in first.'
            });
        }

        const activities = await Activity.find({ user: userId })
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            activities
        });

    } catch (error) {
        console.error('Get activities error:', error);

        res.status(500).json({
            success: false,
            message: 'Unable to load activities.'
        });
    }
};
