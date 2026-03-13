import express from 'express';
import { createOrder, deleteOrder, getAllOrders, getOrderById, updateOrder } from '../controllers/order.controller.js';
import auth from '../middlewares/auth.middleware.js';

const router = express.Router();
// All order routes are protected
router.use(auth);

router.get('/', getAllOrders);
router.post('/', createOrder);
router.get('/:orderId', getOrderById);
router.put('/:orderId', updateOrder);
router.delete('/:orderId', deleteOrder);

export default router;
