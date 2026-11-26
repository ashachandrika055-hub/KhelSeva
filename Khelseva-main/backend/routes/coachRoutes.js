const express = require('express');
const controller = require('../controllers/coachController');
const requireAuth = require('../middleware/requireAuth');

const router = express.Router();

router.get('/mine', requireAuth, controller.getMyCoach);

module.exports = router;
