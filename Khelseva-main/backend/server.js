const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '..', '.env') });
const express = require('express');
const mongoose = require('mongoose');
const cookieParser = require('cookie-parser');
const authRoutes = require('./routes/authRoutes');
const coachRoutes = require('./routes/coachRoutes');
const userRoutes = require('./routes/userRoutes');
const leaderboardRoutes = require('./routes/leaderboardRoutes');
const activityRoutes = require('./routes/activityRoutes');
const achievementRoutes = require('./routes/achievementRoutes');

const projectRoot = path.resolve(__dirname, '..');
const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.use('/api/auth', authRoutes);
app.use('/api/activities', activityRoutes);
app.use('/api/coaches', coachRoutes);
app.use('/api/users', userRoutes);
app.use('/api/achievements', achievementRoutes);
app.use('/api/leaderboard', leaderboardRoutes);

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', database: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected' });
});

app.get('/', (req, res) => {
  res.sendFile(path.join(projectRoot, 'frontend', 'pages', 'index.html'));
});

app.use('/css', express.static(path.join(projectRoot, 'frontend', 'css')));
app.use('/js', express.static(path.join(projectRoot, 'frontend', 'js')));
app.use('/public', express.static(path.join(projectRoot, 'public')));
app.use(express.static(path.join(projectRoot, 'frontend', 'pages')));

async function start() {
  if (!process.env.MONGODB_URI) {
    throw new Error('Missing MONGODB_URI. Copy .env.example to .env and configure MongoDB.');
  }
  if (!process.env.JWT_SECRET) {
    throw new Error('Missing JWT_SECRET. Set it in the project .env file.');
  }

  await mongoose.connect(process.env.MONGODB_URI);
  app.listen(port, () => {
    console.log(`Khelseva is running at http://localhost:${port}`);
  });
}

start().catch((error) => {
  console.error('Unable to start server:', error.message);
  process.exit(1);
});
