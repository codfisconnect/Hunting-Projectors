import { Router } from 'express';
import {
  calculateCheckout,
  createOrder,
  getOrders,
  getOrder,
  cancelOrder
} from '../controllers/orderController.js';
import { authenticate } from '../middleware/auth.js';

const router = Router();

router.use(authenticate); // Order routes require authentication

router.post('/calculate', calculateCheckout);
router.post('/', createOrder);
router.get('/', getOrders);
router.get('/:id', getOrder);
router.post('/:id/cancel', cancelOrder);

export default router;
