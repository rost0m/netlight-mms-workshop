import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { AppModule } from '../src/app.module';
import { ProductsService } from '../src/products/products.service';
import { Product } from '../src/products/products.service';

const mockProducts: Product[] = [
  {
    id: 1,
    name: 'Wireless Headphones',
    price: 79.99,
    originalPrice: 129.99,
    category: 'Audio',
    description: 'Over-ear headphones with 30-hour battery life.',
    image: 'https://example.com/headphones.jpg',
    badge: 'Best Seller',
  },
  {
    id: 2,
    name: 'Smart Watch',
    price: 199.99,
    category: 'Wearables',
    description: 'Always-on display with GPS and health tracking.',
    image: 'https://example.com/watch.jpg',
  },
];

const mockProductsService = {
  findAll: jest.fn(() => mockProducts),
  findOne: jest.fn((id: string) =>
    mockProducts.find((p) => p.id === Number(id)) ?? null,
  ),
};

describe('Products (e2e) — mocked service', () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    })
      .overrideProvider(ProductsService)
      .useValue(mockProductsService)
      .compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  beforeEach(() => {
    jest.clearAllMocks();
    mockProductsService.findAll.mockReturnValue(mockProducts);
    mockProductsService.findOne.mockImplementation((id: string) =>
      mockProducts.find((p) => p.id === Number(id)) ?? null,
    );
  });

  describe('GET /products', () => {
    it('should return 200 with the mocked products array', () => {
      return request(app.getHttpServer())
        .get('/products')
        .expect(200)
        .expect((res: request.Response) => {
          expect(res.body).toHaveLength(2);
          expect(res.body[0].name).toBe('Wireless Headphones');
          expect(res.body[1].name).toBe('Smart Watch');
        });
    });

    it('should call service.findAll once per request', async () => {
      await request(app.getHttpServer()).get('/products').expect(200);
      expect(mockProductsService.findAll).toHaveBeenCalledTimes(1);
    });

    it('should return an empty array when the service returns none', async () => {
      mockProductsService.findAll.mockReturnValueOnce([]);
      const res = await request(app.getHttpServer()).get('/products').expect(200);
      expect(res.body).toEqual([]);
    });

    it('each product in the response should have required fields', () => {
      return request(app.getHttpServer())
        .get('/products')
        .expect(200)
        .expect((res: request.Response) => {
          res.body.forEach((p: Record<string, unknown>) => {
            expect(p).toHaveProperty('id');
            expect(p).toHaveProperty('name');
            expect(p).toHaveProperty('price');
            expect(p).toHaveProperty('category');
          });
        });
    });
  });

  describe('GET /products/:id', () => {
    it('should return 200 with the correct mocked product', () => {
      return request(app.getHttpServer())
        .get('/products/1')
        .expect(200)
        .expect((res: request.Response) => {
          expect(res.body.id).toBe(1);
          expect(res.body.name).toBe('Wireless Headphones');
          expect(res.body.badge).toBe('Best Seller');
        });
    });

    it('should call service.findOne with the id string from the route', async () => {
      await request(app.getHttpServer()).get('/products/2').expect(200);
      expect(mockProductsService.findOne).toHaveBeenCalledWith('2');
    });

    it('should return 404 when the service returns null', () => {
      return request(app.getHttpServer())
        .get('/products/999')
        .expect(404)
        .expect((res: request.Response) => {
          expect(res.body.message).toBe('Product #999 not found');
        });
    });

    it('should return 404 with correct status code structure', () => {
      return request(app.getHttpServer())
        .get('/products/999')
        .expect(404)
        .expect((res: request.Response) => {
          expect(res.body).toHaveProperty('statusCode', 404);
          expect(res.body).toHaveProperty('message');
        });
    });
  });
});
