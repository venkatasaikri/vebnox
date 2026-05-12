// backend/routes/dashboardRoutes.js
import express from 'express';
import { getDashboardSummary } from '../controllers/dashboardController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(protect); // Ensure only logged-in users can access this
router.get('/', getDashboardSummary);

export default router;