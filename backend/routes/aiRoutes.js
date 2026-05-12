// backend/routes/aiRoutes.js
import express from 'express';
import { generatePost, generateReply } from '../controllers/aiController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(protect);

router.post('/generate-post', generatePost);
router.post('/generate-reply', generateReply);

export default router;