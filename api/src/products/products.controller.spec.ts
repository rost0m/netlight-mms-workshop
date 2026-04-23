import { Test, TestingModule } from '@nestjs/testing';
import { NotFoundException } from '@nestjs/common';
import { ProductsController } from './products.controller';
import { ProductsService } from './products.service';
import { Product } from './products.service';

const mockProduct: Product = {
  id: 1,
  name: 'Wireless Headphones',
  price: 79.99,
  originalPrice: 129.99,
  category: 'Audio',
  description: 'Over-ear headphones with 30-hour battery life.',
  image: 'https://example.com/image.jpg',
  badge: 'Best Seller',
};

const secondMockProduct: Product = {
  id: 2,
  name: 'Smart Watch',
  price: 199.99,
  category: 'Wearables',
  description: 'A smart watch.',
  image: 'https://example.com/watch.jpg',
};

const mockProductsService = {
  findAll: jest.fn(),
  findOne: jest.fn(),
};

describe('ProductsController', () => {
  let controller: ProductsController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ProductsController],
      providers: [
        { provide: ProductsService, useValue: mockProductsService },
      ],
    }).compile();

    controller = module.get<ProductsController>(ProductsController);
    jest.clearAllMocks();
    mockProductsService.findAll.mockReturnValue([mockProduct, secondMockProduct]);
    mockProductsService.findOne.mockImplementation((id: string) =>
      id === '1' ? mockProduct : id === '2' ? secondMockProduct : null,
    );
  });

  describe('findAll', () => {
    it('should return the array returned by the service', () => {
      const result = controller.findAll();
      expect(result).toEqual([mockProduct, secondMockProduct]);
    });

    it('should call service.findAll exactly once', () => {
      controller.findAll();
      expect(mockProductsService.findAll).toHaveBeenCalledTimes(1);
    });

    it('should call service.findAll with no arguments', () => {
      controller.findAll();
      expect(mockProductsService.findAll).toHaveBeenCalledWith();
    });

    it('should return an empty array when the service returns none', () => {
      mockProductsService.findAll.mockReturnValueOnce([]);
      expect(controller.findAll()).toEqual([]);
    });
  });

  describe('findOne', () => {
    it('should return the product for a valid id', () => {
      const result = controller.findOne('1');
      expect(result).toEqual(mockProduct);
    });

    it('should pass the id string directly to the service', () => {
      controller.findOne('2');
      expect(mockProductsService.findOne).toHaveBeenCalledWith('2');
    });

    it('should return the correct product when multiple exist', () => {
      expect(controller.findOne('2')).toEqual(secondMockProduct);
    });

    it('should throw NotFoundException when the product does not exist', () => {
      expect(() => controller.findOne('999')).toThrow(NotFoundException);
    });

    it('should include the id in the NotFoundException message', () => {
      expect(() => controller.findOne('999')).toThrow('Product #999 not found');
    });

    it('should not call service.findAll when finding by id', () => {
      controller.findOne('1');
      expect(mockProductsService.findAll).not.toHaveBeenCalled();
    });
  });
});
