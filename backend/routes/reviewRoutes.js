// backend/routes/reviewRoutes.js
import express from 'express';
import { logReviewSent, handleReviewRedirect } from '../controllers/reviewController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

// PUBLIC ROUTE: The customer clicks this link from WhatsApp
router.get('/redirect/:businessId', handleReviewRedirect);

// PROTECTED ROUTE: The user clicks "Send" on the dashboard
router.post('/log-send/:businessId', protect, logReviewSent);

export default router;