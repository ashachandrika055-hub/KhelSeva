
const User = require('../models/User');

const achievementRewards = {
    firstActivity: 10,
    stayConsistent: 20,
    sportsChampion: 50,
    teamPlayer: 15
};

exports.completeAchievement = async (req, res) => {
    try {
        const userId = req.user?._id || req.user?.id;

        if (!userId) {
            return res.status(401).json({
                success: false,
                message: 'Please log in first.'
            });
        }

        const achievementId = req.body.achievementId;
        const points = achievementRewards[achievementId];

        if (!points) {
            return res.status(400).json({
                success: false,
                message: 'Invalid achievement.'
            });
        }

        // Award points only if this achievement is not already completed.
        const user = await User.findOneAndUpdate(
            {
                _id: userId,
                'completedAchievements.achievementId': {
                    $ne: achievementId
                }
            },
            {
                $inc: { rewardPoints: points },
                $push: {
                    completedAchievements: {
                        achievementId: achievementId,
                        completedAt: new Date()
                    }
                }
            },
            {
                new: true
            }
        );

        if (!user) {
            const existingUser = await User.findById(userId);

            if (!existingUser) {
                return res.status(404).json({
                    success: false,
                    message: 'User not found.'
                });
            }

            return res.status(409).json({
                success: false,
                message: 'You have already completed this achievement.'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Achievement completed!',
            awardedPoints: points,
            rewardPoints: user.rewardPoints,
            completedAchievements: user.completedAchievements
        });

    } catch (error) {
        console.error('Achievement error:', error);

        res.status(500).json({
            success: false,
            message: 'Unable to complete achievement.'
        });
    }
};
