// Validation rules for query-string parameters (?limit=5&status=OPEN ...).
// Every rule first checks the value is a plain string, so arrays
// (?id[]=1) and objects (?status[a]=1) are rejected before reaching SQL.
const { query } = require('express-validator');

const TASK_STATUSES = ['OPEN', 'IN_PROGRESS', 'BLOCKED', 'COMPLETED'];
const TASK_PRIORITIES = ['LOW', 'MEDIUM', 'HIGH', 'CRITICAL'];
const ENTITY_TYPES = ['MEETING', 'TASK', 'COMMENT', 'USER', 'AUTH'];

const isPositiveIntString = (v) => typeof v === 'string' && /^[1-9]\d{0,9}$/.test(v);
const isOneOf = (list) => (v) => typeof v === 'string' && list.includes(v);

// GET /api/tasks
const taskQueryRules = [
  query('meetingId').optional().custom(isPositiveIntString)
    .withMessage('meetingId must be a positive whole number.'),
  query('assigneeId').optional().custom(isPositiveIntString)
    .withMessage('assigneeId must be a positive whole number.'),
  query('status').optional().custom(isOneOf(TASK_STATUSES))
    .withMessage('status must be OPEN, IN_PROGRESS, BLOCKED, or COMPLETED.'),
  query('priority').optional().custom(isOneOf(TASK_PRIORITIES))
    .withMessage('priority must be LOW, MEDIUM, HIGH, or CRITICAL.'),
  query('overdue').optional().custom(isOneOf(['true', 'false']))
    .withMessage('overdue must be true or false.')
];

// GET /api/activity
const activityQueryRules = [
  query('entityType').optional().custom(isOneOf(ENTITY_TYPES))
    .withMessage('entityType must be MEETING, TASK, COMMENT, USER, or AUTH.'),
  query('limit').optional()
    .custom((v) => typeof v === 'string' && /^\d{1,3}$/.test(v) && Number(v) >= 1 && Number(v) <= 200)
    .withMessage('limit must be a whole number between 1 and 200.')
];

module.exports = {
  taskQueryRules,
  activityQueryRules
};