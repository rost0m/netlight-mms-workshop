import { ProductsService } from './products.service';
import { Product } from './products.service';

describe('ProductsService', () => {
  let service: ProductsService;

  beforeEach(() => {
    service = new ProductsService();
  });

  describe('findAll', () => {
    it('should return an array of products', () => {
      const products = service.findAll();
      expect(Array.isArray(products)).toBe(true);
    });

    it('should return 9 products', () => {
      const products = service.findAll();
      expect(products).toHaveLength(9);
    });

    it('every product should have required fields', () => {
      const products = service.findAll();
      products.forEach((p) => {
        expect(p).toHaveProperty('id');
        expect(p).toHaveProperty('name');
        expect(p).toHaveProperty('price');
        expect(p).toHaveProperty('category');
        expect(p).toHaveProperty('description');
        expect(p).toHaveProperty('image');
      });
    });

    it('all product ids should be unique', () => {
      const products = service.findAll();
      const ids = products.map((p) => p.id);
      const uniqueIds = new Set(ids);
      expect(uniqueIds.size).toBe(products.length);
    });

    it('all product prices should be positive numbers', () => {
      const products = service.findAll();
      products.forEach((p) => {
        expect(typeof p.price).toBe('number');
        expect(p.price).toBeGreaterThan(0);
      });
    });

    it('originalPrice should be greater than price when present', () => {
      const products = service.findAll();
      const discounted = products.filter(
        (p): p is Product & { originalPrice: number } =>
          p.originalPrice !== undefined,
      );
      expect(discounted.length).toBeGreaterThan(0);
      discounted.forEach((p) => {
        expect(p.originalPrice).toBeGreaterThan(p.price);
      });
    });

    it('should return the same reference each call (no copying)', () => {
      const first = service.findAll();
      const second = service.findAll();
      expect(first).toEqual(second);
    });
  });

  describe('findOne', () => {
    it('should return a product when given a valid id', () => {
      const product = service.findOne('1');
      expect(product).not.toBeNull();
      expect(product?.id).toBe(1);
      expect(product?.name).toBe('Wireless Headphones');
    });

    it('should return null when the product does not exist', () => {
      const product = service.findOne('999');
      expect(product).toBeNull();
    });

    it('should handle string ids that are valid numbers', () => {
      const product = service.findOne('5');
      expect(product).not.toBeNull();
      expect(product?.id).toBe(5);
    });

    it('should return null for id "0"', () => {
      expect(service.findOne('0')).toBeNull();
    });

    it('should return null for non-numeric id', () => {
      expect(service.findOne('abc')).toBeNull();
    });

    it('should find every product by its own id', () => {
      const all = service.findAll();
      all.forEach((p) => {
        const found = service.findOne(String(p.id));
        expect(found).not.toBeNull();
        expect(found?.id).toBe(p.id);
      });
    });
  });
});
