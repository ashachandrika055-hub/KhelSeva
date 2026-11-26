const User = require('../models/User');

async function getLeaderboard(req, res) {
  try {
    const users = await User.find()
      .select('firstName lastName sport rewardPoints')
      .sort({ rewardPoints: -1 })
      .limit(100);
    res.json({ users });
  } catch (error) {
    console.error('Unable to load leaderboard:', error.message);
    res.status(500).json({ message: 'Unable to load leaderboard' });
  }
}

module.exports = { getLeaderboard };
