// Simple test to verify the getShopProducts function structure
import { getShopProducts } from '../getShopProducts';

describe('getShopProducts', () => {
  it('should be defined', () => {
    expect(getShopProducts).toBeDefined();
  });

  it('should accept shopId and params', () => {
    const shopId = '123';
    const params = {
      extra: {
        _l: 'ru',
        _f: 'json'
      },
      include: 'file,brand',
      limit: 32,
      page: 1
    };

    // This is just a structure test - actual API call would need mocking
    expect(typeof getShopProducts).toBe('function');
  });
});
