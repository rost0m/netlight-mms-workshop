import { Test, TestingModule } from '@nestjs/testing';
import { CartController } from './cart.controller';
import { CartService, Cart } from './cart.service';

const emptyCart: Cart = {
  sessionId: 'test-session',
  items: [],
  totalItems: 0,
  totalPrice: 0,
};

describe('CartController', () => {
  let controller: CartController;
  let service: CartService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [CartController],
      providers: [
        {
          provide: CartService,
          useValue: {
            getCart: jest.fn().mockReturnValue(emptyCart),
            addItem: jest.fn().mockReturnValue(emptyCart),
            updateItem: jest.fn().mockReturnValue(emptyCart),
            removeItem: jest.fn().mockReturnValue(emptyCart),
          },
        },
      ],
    }).compile();

    controller = module.get<CartController>(CartController);
    service = module.get<CartService>(CartService);
  });

  describe('getCart', () => {
    it('should call service.getCart with sessionId', () => {
      controller.getCart('test-session');
      expect(service.getCart).toHaveBeenCalledWith('test-session');
    });
  });

  describe('addItem', () => {
    it('should call service.addItem with sessionId and dto', () => {
      const dto = {
        productId: 1,
        name: 'Test',
        price: 10,
        image: 'img.png',
      };
      controller.addItem('test-session', dto);
      expect(service.addItem).toHaveBeenCalledWith('test-session', dto);
    });
  });

  describe('updateItem', () => {
    it('should call service.updateItem with sessionId, productId, and dto', () => {
      const dto = { quantity: 3 };
      controller.updateItem('test-session', '1', dto);
      expect(service.updateItem).toHaveBeenCalledWith('test-session', 1, dto);
    });
  });

  describe('removeItem', () => {
    it('should call service.removeItem with sessionId and productId', () => {
      controller.removeItem('test-session', '1');
      expect(service.removeItem).toHaveBeenCalledWith('test-session', 1);
    });
  });
});
