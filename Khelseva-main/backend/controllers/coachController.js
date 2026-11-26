const Coach = require('../models/Coach');

async function getMyCoach(req, res) {
  try {
    const sport = req.user.sport || '';
    const coach = sport
      ? await Coach.findOne({ sport, active: true })
          .select('name sport bio imageUrl contactUrl videoUrl')
          .lean()
      : null;

    res.json({ sport, coach });
  } catch (error) {
    console.error('Unable to find a coach for the user:', error.message);
    res.status(500).json({ message: 'Unable to find a matching coach' });
  }
}

module.exports = { getMyCoach };
