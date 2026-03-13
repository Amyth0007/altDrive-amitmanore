import {
  createProduct as createProductService,
  deleteProduct as deleteProductService,
  getAllProducts as getAllProductsService,
  getProductById as getProductByIdService,
  updateProduct as updateProductService
} from '../services/product.service.js';

export const getAllProducts = async (req, res) => {
  try {
    const products = await getAllProductsService(req.user.id);
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getProductById = async (req, res) => {
  try {
    const product = await getProductByIdService(req.params.id, req.user.id);
    res.json(product);
  } catch (err) {
    res.status(404).json({ message: err.message });
  }
};


export const createProduct = async (req, res) => {
  try {
    const { name, price, description } = req.body;
    const newProduct = await createProductService(req.user.id, name, price, description);
    res.status(201).json(newProduct);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

export const updateProduct = async (req, res) => {
  try {
    const product = await updateProductService(req.params.id, req.user.id, req.body);
    res.json(product);
  } catch (err) {
    res.status(404).json({ message: err.message });
  }
};

export const deleteProduct = async (req, res) => {
  try {
    const result = await deleteProductService(req.params.id, req.user.id);
    res.json(result);
  } catch (err) {
    res.status(404).json({ message: err.message });
  }
};

