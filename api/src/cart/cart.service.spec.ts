import { CartService, Cart } from './cart.service';

describe('CartService', () => {
  let service: CartService;
  const sessionId = 'test-session';

  const itemDto = {
    productId: 1,
    name: 'Wireless Headphones',
    price: 79.99,
    image: 'https://example.com/image.png',
    quantity: 1,
  };

  const itemDto2 = {
    productId: 2,
    name: '4K Smart TV',
    price: 549.99,
    image: 'https://example.com/tv.png',
    quantity: 1,
  };

  beforeEach(() => {
    service = new CartService();
  });

  describe('getCart', () => {
    it('should return an empty cart for a new session', () => {
      const cart: Cart = service.getCart(sessionId);
      expect(cart.sessionId).toBe(sessionId);
      expect(cart.items).toEqual([]);
      expect(cart.totalItems).toBe(0);
      expect(cart.totalPrice).toBe(0);
    });
  });

  describe('addItem', () => {
    it('should add a new item to the cart', () => {
      const cart = service.addItem(sessionId, itemDto);
      expect(cart.items).toHaveLength(1);
      expect(cart.items[0].productId).toBe(1);
      expect(cart.items[0].quantity).toBe(1);
    });

    it('should increment quantity when item already exists', () => {
      service.addItem(sessionId, itemDto);
      const cart = service.addItem(sessionId, itemDto);
      expect(cart.items).toHaveLength(1);
      expect(cart.items[0].quantity).toBe(2);
    });
  });

  describe('updateItem', () => {
    it('should update the item quantity', () => {
      service.addItem(sessionId, itemDto);
      const cart = service.updateItem(sessionId, 1, { quantity: 5 });
      expect(cart.items[0].quantity).toBe(5);
    });

    it('should remove the item when quantity is 0', () => {
      service.addItem(sessionId, itemDto);
      const cart = service.updateItem(sessionId, 1, { quantity: 0 });
      expect(cart.items).toHaveLength(0);
    });
  });

  describe('removeItem', () => {
    it('should remove the correct item', () => {
      service.addItem(sessionId, itemDto);
      service.addItem(sessionId, itemDto2);
      const cart = service.removeItem(sessionId, 1);
      expect(cart.items).toHaveLength(1);
      expect(cart.items[0].productId).toBe(2);
    });
  });

  describe('totals', () => {
    it('should calculate totalItems as the sum of all quantities', () => {
      service.addItem(sessionId, itemDto);
      service.addItem(sessionId, itemDto2);
      service.addItem(sessionId, itemDto); // quantity becomes 2
      const cart = service.getCart(sessionId);
      expect(cart.totalItems).toBe(3);
    });

    it('should calculate totalPrice as the sum of price × quantity', () => {
      service.addItem(sessionId, itemDto);
      service.addItem(sessionId, itemDto2);
      service.addItem(sessionId, itemDto); // quantity becomes 2
      const cart = service.getCart(sessionId);
      // 79.99 * 2 + 549.99 * 1 = 709.97
      expect(cart.totalPrice).toBeCloseTo(709.97, 2);
    });
  });
});
