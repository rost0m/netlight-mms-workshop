import { ProductsService } from './products.service';

describe('ProductsService', () => {
  let service: ProductsService;

  beforeEach(() => {
    service = new ProductsService();
  });

  describe('findAll', () => {
    it('should return all products', () => {
      const products = service.findAll();
      expect(products).toBeInstanceOf(Array);
      expect(products.length).toBeGreaterThan(0);
    });

    it('should return objects with required fields', () => {
      const products = service.findAll();
      for (const product of products) {
        expect(product).toHaveProperty('id');
        expect(product).toHaveProperty('name');
        expect(product).toHaveProperty('price');
        expect(product).toHaveProperty('category');
        expect(product).toHaveProperty('description');
        expect(product).toHaveProperty('image');
      }
    });
  });

  describe('findOne', () => {
    it('should return the correct product by id', () => {
      const product = service.findOne('1');
      expect(product).toBeDefined();
      expect(product!.id).toBe(1);
      expect(product!.name).toBe('Wireless Headphones');
    });

    it('should return null for an unknown id', () => {
      const product = service.findOne('99999');
      expect(product).toBeNull();
    });
  });
});
