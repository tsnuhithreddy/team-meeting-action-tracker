const express = require('express');
const taskController = require('../controllers/taskController');
const commentController = require('../controllers/commentController');
const { createTaskRules, updateTaskRules, updateStatusRules, validate } = require('../validators/taskValidator');
const { addCommentRules, validate: validateComment } = require('../validators/commentValidator');
const { taskQueryRules } = require('../validators/queryValidator');
const authenticateToken = require('../middleware/authMiddleware');
const { authorizeRoles } = require('../middleware/roleMiddleware');
const { validateIdParam } = require('../middleware/paramMiddleware');

const router = express.Router();

// Reject non-numeric :id values (e.g. /tasks/abc) with a 400
router.param('id', validateIdParam);

router.use(authenticateToken);

// Task Routes
router.get('/my-tasks', taskController.getMyTasks);
router.get('/', taskQueryRules, validate, taskController.getAllTasks);
router.post('/', authorizeRoles('ADMIN', 'MANAGER'), createTaskRules, validate, taskController.createTask);
router.get('/:id', taskController.getTaskById);
router.put('/:id', authorizeRoles('ADMIN', 'MANAGER'), updateTaskRules, validate, taskController.updateTask);
router.patch('/:id/status', updateStatusRules, validate, taskController.updateTaskStatus);
router.delete('/:id', authorizeRoles('ADMIN', 'MANAGER'), taskController.deleteTask);

// Comments Endpoints for a specific Task
router.get('/:id/comments', commentController.getCommentsByTask);
router.post('/:id/comments', addCommentRules, validateComment, commentController.addComment);

module.exports = router;