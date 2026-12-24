import { Router } from 'express';
import { createEnquiry } from '../controllers/enquiryController.js';

import { publicPostLimiter } from '../middleware/rateLimit.js';
const router = Router();

router.post('/', publicPostLimiter, createEnquiry);

export default router;
