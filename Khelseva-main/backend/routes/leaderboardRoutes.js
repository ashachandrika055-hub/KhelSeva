const express = require('express');
const controller = require('../controllers/leaderboardController');
const requireAuth = require('../middleware/requireAuth');

const router = express.Router();

router.get('/', requireAuth, controller.getLeaderboard);

module.exports = router;
