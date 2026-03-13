import { jest } from '@jest/globals';
import * as productService from '../src/services/product.service.js';

jest.unstable_mockModule('../src/services/product.service.js', () => ({
  ...productService,
  getAllProducts: jest.fn()
}));

let getAllProductsController;
beforeAll(async () => {
  const controller = await import('../src/controllers/product.controller.js');
  getAllProductsController = controller.getAllProducts;
});

describe('Product Controller', () => {
  let req, res;

  beforeEach(() => {
    req = { user: { id: 'user-1' } };
    res = {
      json: jest.fn(),
      status: jest.fn().mockReturnThis()
    };
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should return products for the user', async () => {
    const mockProducts = [
      { id: 'p1', name: 'Product 1' },
      { id: 'p2', name: 'Product 2' }
    ];
    (await import('../src/services/product.service.js')).getAllProducts.mockResolvedValue(mockProducts);

    await getAllProductsController(req, res);

    expect(res.json).toHaveBeenCalledWith(mockProducts);
  });
});
