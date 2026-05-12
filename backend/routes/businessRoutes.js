// backend/routes/businessRoutes.js
import express from 'express';
import { 
  getBusinesses, 
  createBusiness, 
  updateBusiness, 
  deleteBusiness 
} from '../controllers/businessController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

// Apply the 'protect' middleware to all routes in this file
router.use(protect);

router.route('/')
  .get(getBusinesses)
  .post(createBusiness);

router.route('/:id')
  .put(updateBusiness)
  .delete(deleteBusiness);

export default router;