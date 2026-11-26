const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

function setAuthCookie(res, user) {
  const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });
  res.cookie('token', token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    maxAge: 7 * 24 * 60 * 60 * 1000
  });
}

async function register(req, res) {
  try {
    const {
      firstName, lastName, email, mobileNumber, password,
      state = '', city = '', language = '', weight = '', height,
      medical = '', sport = ''
    } = req.body;

    if (!firstName || !lastName || !email || !mobileNumber || !password) {
      return res.status(400).json({ message: 'Required registration fields are missing' });
    }
    if (password.length < 8) {
      return res.status(400).json({ message: 'Password must be at least 8 characters' });
    }

    const normalizedEmail = email.toLowerCase().trim();
    const existingUser = await User.findOne({ email: normalizedEmail });
    if (existingUser) return res.status(409).json({ message: 'An account with this email already exists' });

    const user = await User.create({
      firstName,
      lastName,
      email: normalizedEmail,
      mobileNumber,
      passwordHash: await bcrypt.hash(password, 12),
      state,
      city,
      language,
      weight,
      height: height ? Number(height) : undefined,
      medical,
      sport
    });

    setAuthCookie(res, user);
    res.status(201).json({ user: await User.findById(user._id).select('-passwordHash') });
  } catch (error) {
    console.error('Unable to register account:', error.message);
    if (error.code === 11000) return res.status(409).json({ message: 'An account with this email already exists' });
    res.status(500).json({ message: 'Unable to register account' });
  }
}

async function login(req, res) {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ message: 'Email and password are required' });

    const user = await User.findOne({ email: email.toLowerCase().trim() });
    if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    setAuthCookie(res, user);
    res.json({ user: await User.findById(user._id).select('-passwordHash') });
  } catch (error) {
    console.error('Unable to log in:', error.message);
    res.status(500).json({ message: 'Unable to log in' });
  }
}

function logout(req, res) {
  res.clearCookie('token');
  res.json({ message: 'Logged out' });
}

function currentUser(req, res) {
  res.json({ user: req.user });
}

module.exports = { register, login, logout, currentUser };
