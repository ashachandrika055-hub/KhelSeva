const User = require('../models/User');

const allowedFields = [
  'firstName', 'lastName', 'mobileNumber', 'state', 'city', 'language',
  'weight', 'height', 'medical', 'sport', 'gender', 'age'
];

async function updateMe(req, res) {
  const updates = {};
  for (const field of allowedFields) {
    if (req.body[field] !== undefined) updates[field] = req.body[field];
  }

  try {
    const user = await User.findByIdAndUpdate(req.user._id, updates, {
      new: true,
      runValidators: true
    }).select('-passwordHash');
    res.json({ user });
  } catch (error) {
    console.error('Unable to update profile:', error.message);
    res.status(400).json({ message: 'Unable to update profile' });
  }
}

module.exports = { updateMe };
