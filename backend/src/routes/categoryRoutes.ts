import { Router } from 'express';
import { getCategories, getCategory } from '../controllers/categoryController.js';

// Public catalogue reads only. Category create/update/delete live under
// /api/admin/categories behind authenticate + requireRole(['ADMIN']).
const router = Router();
router.get('/', getCategories);
router.get('/:identifier', getCategory);
export default router;
