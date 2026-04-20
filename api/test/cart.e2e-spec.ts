import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import * as request from 'supertest';
import { AppModule } from '../src/app.module';
import { mockAddItemDto, mockAddItemDto2 } from './fixtures';

describe('Cart (e2e)', () => {
  let app: INestApplication;
  const sessionId = 'e2e-test-session';

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it('GET /cart/:sessionId (new session) → 200 returns empty cart', () => {
    return request(app.getHttpServer())
      .get(`/cart/${sessionId}`)
      .expect(200)
      .expect((res) => {
        expect(res.body.sessionId).toBe(sessionId);
        expect(res.body.items).toEqual([]);
        expect(res.body.totalItems).toBe(0);
        expect(res.body.totalPrice).toBe(0);
      });
  });

  it('POST /cart/:sessionId/items → 201 returns cart with one item', () => {
    return request(app.getHttpServer())
      .post(`/cart/${sessionId}/items`)
      .send(mockAddItemDto)
      .expect(201)
      .expect((res) => {
        expect(res.body.items).toHaveLength(1);
        expect(res.body.items[0].productId).toBe(mockAddItemDto.productId);
        expect(res.body.totalItems).toBe(1);
      });
  });

  it('POST /cart/:sessionId/items (same product twice) → 201 quantity is 2', () => {
    return request(app.getHttpServer())
      .post(`/cart/${sessionId}/items`)
      .send(mockAddItemDto)
      .expect(201)
      .expect((res) => {
        expect(res.body.items).toHaveLength(1);
        expect(res.body.items[0].quantity).toBe(2);
      });
  });

  it('PATCH /cart/:sessionId/items/:productId → 200 updates quantity', () => {
    return request(app.getHttpServer())
      .patch(`/cart/${sessionId}/items/${mockAddItemDto.productId}`)
      .send({ quantity: 5 })
      .expect(200)
      .expect((res) => {
        expect(res.body.items[0].quantity).toBe(5);
      });
  });

  it('PATCH /cart/:sessionId/items/:productId with quantity 0 → 200 removes item', () => {
    return request(app.getHttpServer())
      .patch(`/cart/${sessionId}/items/${mockAddItemDto.productId}`)
      .send({ quantity: 0 })
      .expect(200)
      .expect((res) => {
        const item = res.body.items.find(
          (i: { productId: number }) =>
            i.productId === mockAddItemDto.productId,
        );
        expect(item).toBeUndefined();
      });
  });

  it('DELETE /cart/:sessionId/items/:productId → 200 removes item', async () => {
    // Add two items first
    await request(app.getHttpServer())
      .post(`/cart/${sessionId}/items`)
      .send(mockAddItemDto);
    await request(app.getHttpServer())
      .post(`/cart/${sessionId}/items`)
      .send(mockAddItemDto2);

    return request(app.getHttpServer())
      .delete(`/cart/${sessionId}/items/${mockAddItemDto.productId}`)
      .expect(200)
      .expect((res) => {
        const item = res.body.items.find(
          (i: { productId: number }) =>
            i.productId === mockAddItemDto.productId,
        );
        expect(item).toBeUndefined();
        expect(res.body.items.length).toBeGreaterThanOrEqual(1);
      });
  });

  it('Cart totals are correct after mutations', async () => {
    // Use a fresh session for this test
    const freshSession = 'totals-test-session';

    await request(app.getHttpServer())
      .post(`/cart/${freshSession}/items`)
      .send(mockAddItemDto); // 79.99 × 1

    await request(app.getHttpServer())
      .post(`/cart/${freshSession}/items`)
      .send(mockAddItemDto2); // 549.99 × 1

    await request(app.getHttpServer())
      .post(`/cart/${freshSession}/items`)
      .send(mockAddItemDto); // 79.99 qty becomes 2

    const res = await request(app.getHttpServer())
      .get(`/cart/${freshSession}`)
      .expect(200);

    expect(res.body.totalItems).toBe(3); // 2 + 1
    expect(res.body.totalPrice).toBeCloseTo(709.97, 2); // 79.99*2 + 549.99
  });
});
