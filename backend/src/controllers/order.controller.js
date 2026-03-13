import {
  createOrder as createOrderService,
  deleteOrder as deleteOrderService,
  getAllOrders as getAllOrdersService,
  getOrderById as getOrderByIdService,
  updateOrder as updateOrderService
} from '../services/order.service.js';

export const createOrder = async (req, res) => {
  try {
    const { productIds, totalAmount } = req.body;
    if (!productIds || !totalAmount) {
      return res.status(400).json({ message: 'Product IDs and totalAmount are required' });
    }
    const newOrder = await createOrderService(req.user.id, productIds, totalAmount);
    res.status(201).json(newOrder);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

export const getOrderById = async (req, res) => {
  try {
    const order = await getOrderByIdService(req.params.orderId, req.user.id);
    res.json(order);
  } catch (err) {
    if (err.message === 'Order not found') {
      return res.status(404).json({ message: err.message });
    } else if (err.message === 'Access denied') {
      return res.status(403).json({ message: err.message });
    } else {
      return res.status(500).json({ message: err.message });
    }
  }
};

export const getAllOrders = async (req, res) => {
  try {
    const orders = await getAllOrdersService(req.user.id);
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const updateOrder = async (req, res) => {
  try {
    const updatedOrder = await updateOrderService(req.params.orderId, req.user.id, req.body);
    res.json(updatedOrder);
  } catch (err) {
    if (err.message === 'Order not found') {
      return res.status(404).json({ message: err.message });
    } else if (err.message === 'Access denied') {
      return res.status(403).json({ message: err.message });
    } else {
      return res.status(400).json({ message: err.message });
    }
  }
};

export const deleteOrder = async (req, res) => {
  try {
    const result = await deleteOrderService(req.params.orderId, req.user.id);
    res.json(result);
  } catch (err) {
    if (err.message === 'Order not found') {
      return res.status(404).json({ message: err.message });
    } else if (err.message === 'Access denied') {
      return res.status(403).json({ message: err.message });
    } else {
      return res.status(500).json({ message: err.message });
    }
  }
};


