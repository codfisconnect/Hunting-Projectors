import { Router } from 'express';
import { getReviews, getProductReviews, createReview } from '../controllers/reviewController.js';

import { publicPostLimiter } from '../middleware/rateLimit.js';
const router = Router();

router.get('/', getReviews);
router.get('/product/:productId', getProductReviews);
router.post('/', publicPostLimiter, createReview);

export default router;
