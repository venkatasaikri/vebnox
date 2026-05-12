// backend/routes/rankRoutes.js
import express from 'express';
import { getKeywords, addKeyword, addRankEntry } from '../controllers/rankController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(protect); // Ensure user is logged in

router.post('/', addKeyword);
router.get('/:businessId', getKeywords);
router.post('/:keywordId/entry', addRankEntry);

export default router;