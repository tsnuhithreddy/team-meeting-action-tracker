const express = require('express');
const activityController = require('../controllers/activityController');
const authenticateToken = require('../middleware/authMiddleware');
const { activityQueryRules } = require('../validators/queryValidator');
const { validate } = require('../validators/taskValidator');

const router = express.Router();

router.use(authenticateToken);

// GET /api/activity (scoped by user role)
router.get('/', activityQueryRules, validate, activityController.getActivityLogs);

module.exports = router;