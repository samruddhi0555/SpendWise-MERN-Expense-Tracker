import { Router } from 'express';
import { getBudget, setBudget } from '../controllers/budgetController.js';
import { asyncHandler } from '../middleware/asyncHandler.js';

const router = Router();
router.get('/', asyncHandler(getBudget));
router.put('/:month', asyncHandler(setBudget));
export default router;
