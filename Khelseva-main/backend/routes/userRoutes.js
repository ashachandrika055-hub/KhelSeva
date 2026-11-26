const express = require('express');
const controller = require('../controllers/userController');
const requireAuth = require('../middleware/requireAuth');

const router = express.Router();

router.patch('/me', requireAuth, controller.updateMe);

module.exports = router;
