import Order from '../models/Order.js';

export const createOrder = async (userId, productIds, totalAmount) => {
  const order = new Order({
    userId,
    productIds,
    totalAmount
  });
  return await order.save();
};

export const getOrderById = async (orderId, userId) => {
  const order = await Order.findOne({ orderId }).populate('productIds');
  if (!order) throw new Error('Order not found');
  if (order.userId.toString() !== userId) {
    throw new Error('Access denied');
  }
  return order;
};

export const getAllOrders = async (userId) => {
  return await Order.find({ userId }).populate('productIds');
};

export const updateOrder = async (orderId, userId, updateData) => {
  const order = await Order.findOne({ orderId });
  if (!order) throw new Error('Order not found');
  if (order.userId.toString() !== userId) {
    throw new Error('Access denied');
  }
  Object.assign(order, updateData);
  return await order.save();
};

export const deleteOrder = async (orderId, userId) => {
  const order = await Order.findOne({ orderId });
  if (!order) throw new Error('Order not found');
  if (order.userId.toString() !== userId) {
    throw new Error('Access denied');
  }
  await Order.deleteOne({ orderId });
  return { message: 'Order deleted successfully' };
};

