
const express = require('express');
const router = express.Router();

const requireAuth = require('../middleware/requireAuth');
const achievementController = require('../controllers/achievementController');

router.post(
    '/complete',
    requireAuth,
    achievementController.completeAchievement
);

module.exports = router;
