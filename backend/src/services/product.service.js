import Product from '../models/Product.js';

export const getAllProducts = async (userId) => {
  return await Product.find({ creatorId: userId });
};

export const getProductById = async (id, userId) => {
  const product = await Product.findOne({ _id: id, creatorId: userId });
  if (!product) throw new Error('Product not found or access denied');
  return product;
};

export const createProduct = async (userId, name, price, description) => {
  if (!name || price == null || !description) {
    throw new Error('All fields are required');
  }
  const product = new Product({ name, price, description, creatorId: userId });
  return await product.save();
};

export const updateProduct = async (id, userId, updateData) => {
  const product = await Product.findOneAndUpdate(
    { _id: id, creatorId: userId },
    updateData,
    { new: true, runValidators: true }
  );
  if (!product) throw new Error('Product not found or access denied');
  return product;
};

export const deleteProduct = async (id, userId) => {
  const product = await Product.findOneAndDelete({ _id: id, creatorId: userId });
  if (!product) throw new Error('Product not found or access denied');
  return { message: 'Product deleted successfully' };
};


