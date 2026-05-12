// backend/routes/competitorRoutes.js
import express from 'express';
import { 
  getCompetitors, 
  addCompetitor, 
  updateCompetitor, 
  deleteCompetitor 
} from '../controllers/competitorController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(protect);

router.post('/', addCompetitor);
router.get('/:businessId', getCompetitors);
router.route('/:id').put(updateCompetitor).delete(deleteCompetitor);

export default router;