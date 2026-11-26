
const express = require('express');
const router = express.Router();

const requireAuth = require('../middleware/requireAuth');
const activityController = require('../controllers/activityController');

router.post('/add', requireAuth, activityController.addActivity);

router.get('/my', requireAuth, activityController.getMyActivities);

module.exports = router;
