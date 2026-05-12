// backend/routes/taskRoutes.js
import express from 'express';
import { getTasks, updateTaskStatus, getTaskAnalytics } from '../controllers/taskController.js'; // Import the new controller
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(protect);

// PUT THIS ABOVE THE /:id ROUTE!
router.get('/analytics', getTaskAnalytics);

router.get('/', getTasks);
router.put('/:id/status', updateTaskStatus);

export default router;