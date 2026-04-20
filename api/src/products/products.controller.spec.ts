import { Test, TestingModule } from '@nestjs/testing';
import { NotFoundException } from '@nestjs/common';
import { ProductsController } from './products.controller';
import { ProductsService } from './products.service';
import { Product } from './dto/product.dto';

const mockProducts: Product[] = [
  {
    id: 1,
    name: 'Test Product',
    price: 10,
    category: 'Test',
    description: 'A test product',
    image: 'https://example.com/image.png',
  },
];

describe('ProductsController', () => {
  let controller: ProductsController;
  let service: ProductsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ProductsController],
      providers: [
        {
          provide: ProductsService,
          useValue: {
            findAll: jest.fn().mockReturnValue(mockProducts),
            findOne: jest.fn(),
          },
        },
      ],
    }).compile();

    controller = module.get<ProductsController>(ProductsController);
    service = module.get<ProductsService>(ProductsService);
  });

  describe('findAll', () => {
    it('should call service.findAll() and return the result', () => {
      const result = controller.findAll();
      expect(service.findAll).toHaveBeenCalled();
      expect(result).toEqual(mockProducts);
    });
  });

  describe('findOne', () => {
    it('should call service.findOne() with the correct id', () => {
      (service.findOne as jest.Mock).mockReturnValue(mockProducts[0]);
      controller.findOne('1');
      expect(service.findOne).toHaveBeenCalledWith('1');
    });

    it('should throw NotFoundException when service returns null', () => {
      (service.findOne as jest.Mock).mockReturnValue(null);
      expect(() => controller.findOne('99')).toThrow(NotFoundException);
    });
  });
});
