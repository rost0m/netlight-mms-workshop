# [TICKET] Write Tests for Backend API

**Project:** MMS Workshop
**Issue Type:** Task
**Priority:** High
**Component:** Backend
**Labels:** `testing`, `quality`, `backend`

---

## Summary

Write unit and end-to-end (e2e) tests for the NestJS backend API, covering the Products and Cart modules. Establish a testing baseline so regressions are caught before they reach production.

---

## Background

The backend currently has no tests. NestJS ships with Jest and `@nestjs/testing` out of the box, providing utilities to spin up isolated module contexts for unit tests and a full app instance for e2e tests. This ticket should be completed **after** the TypeScript migration ticket, as typed DTOs and classes make tests significantly easier to write and maintain.

---

## Goals

- Set up the Jest testing infrastructure (config, scripts)
- Write unit tests for `ProductsService` and `CartService`
- Write unit tests for `ProductsController` and `CartController`
- Write e2e tests for all REST endpoints
- Achieve meaningful coverage on all business logic

---

## Scope

### Setup

**Install dependencies:**

```bash
npm install --save-dev @nestjs/testing jest @types/jest ts-jest supertest @types/supertest
```

**`jest.config.ts`:**

```ts
export default {
  moduleFileExtensions: ['js', 'json', 'ts'],
  rootDir: 'src',
  testRegex: '.*\\.spec\\.ts$',
  transform: { '^.+\\.(t|j)s$': 'ts-jest' },
  collectCoverageFrom: ['**/*.(t|j)s'],
  coverageDirectory: '../coverage',
  testEnvironment: 'node',
};
```

**Add scripts to `package.json`:**

```json
"test": "jest",
"test:watch": "jest --watch",
"test:cov": "jest --coverage",
"test:e2e": "jest --config ./test/jest-e2e.json"
```

---

### Unit Tests — Products

**`src/products/products.service.spec.ts`**

Test `ProductsService` in isolation (no HTTP, no module bootstrap):

| Test | Description |
|---|---|
| `findAll()` returns all products | Assert the returned array has the correct length and shape |
| `findAll()` returns objects with required fields | Each item has `id`, `name`, `price`, `category`, `description`, `image` |
| `findOne(id)` returns the correct product | Match by id |
| `findOne(id)` returns `null` for unknown id | Assert `null` when product does not exist |

**`src/products/products.controller.spec.ts`**

Test `ProductsController` with a mocked `ProductsService`:

| Test | Description |
|---|---|
| `getProducts()` calls `service.findAll()` and returns the result | Verify delegation |
| `getProduct(id)` calls `service.findOne(id)` with the correct id | Verify id is passed through |
| `getProduct(id)` throws `NotFoundException` when service returns `null` | Verify 404 handling |

---

### Unit Tests — Cart

**`src/cart/cart.service.spec.ts`**

Test `CartService` business logic in isolation:

| Test | Description |
|---|---|
| `getCart(sessionId)` returns an empty cart for a new session | `items: []`, `totalItems: 0`, `totalPrice: 0` |
| `addItem()` adds a new item to the cart | Item appears in `items` array |
| `addItem()` increments quantity when item already exists | No duplicate items, quantity increases |
| `updateQuantity()` updates the item's quantity | Assert new quantity |
| `updateQuantity(quantity=0)` removes the item | Item no longer in `items` |
| `removeItem()` removes the correct item | Correct item deleted, others remain |
| `totalItems` is always the sum of all quantities | Recalculated after every mutation |
| `totalPrice` is always the sum of `price × quantity` | Recalculated after every mutation |

**`src/cart/cart.controller.spec.ts`**

Test `CartController` with a mocked `CartService`:

| Test | Description |
|---|---|
| `getCart()` calls `service.getCart(sessionId)` | Verify delegation |
| `addItem()` calls `service.addItem(sessionId, dto)` | Verify params forwarded |
| `updateItem()` calls `service.updateQuantity(sessionId, productId, dto)` | Verify params forwarded |
| `removeItem()` calls `service.removeItem(sessionId, productId)` | Verify params forwarded |

---

### End-to-End Tests

**`test/products.e2e-spec.ts`**

Boot the full NestJS app and make real HTTP calls using `supertest`:

| Test | Expected |
|---|---|
| `GET /products` → 200 | Returns array of products |
| `GET /products` response shape | Each item has `id`, `name`, `price`, `category`, `description`, `image` |
| `GET /products/:id` with valid id → 200 | Returns single matching product |
| `GET /products/:id` with invalid id → 404 | Returns `{ statusCode: 404, message: '...' }` |

**`test/cart.e2e-spec.ts`**

| Test | Expected |
|---|---|
| `GET /cart/:sessionId` (new session) → 200 | Returns empty cart |
| `POST /cart/:sessionId/items` → 201 | Returns cart with one item |
| `POST /cart/:sessionId/items` (same product twice) → 201 | Quantity is 2, not two entries |
| `PATCH /cart/:sessionId/items/:productId` → 200 | Returns cart with updated quantity |
| `PATCH /cart/:sessionId/items/:productId` with `quantity: 0` → 200 | Item is removed |
| `DELETE /cart/:sessionId/items/:productId` → 200 | Item no longer in cart |
| Cart totals are correct after each mutation | `totalItems` and `totalPrice` match expected values |

---

### File Structure

```
api/
├── src/
│   ├── products/
│   │   ├── products.service.spec.ts
│   │   └── products.controller.spec.ts
│   └── cart/
│       ├── cart.service.spec.ts
│       └── cart.controller.spec.ts
├── test/
│   ├── products.e2e-spec.ts
│   ├── cart.e2e-spec.ts
│   ├── jest-e2e.json
│   └── app.e2e-spec.ts   ← basic smoke test (app boots, /products responds)
├── jest.config.ts
└── package.json
```

---

## Out of Scope

- Frontend tests
- Performance / load testing
- Database integration tests (no DB in scope)
- Test coverage thresholds enforced in CI (tracked separately)

---

## Acceptance Criteria

- [ ] `npm test` runs all unit tests and they pass
- [ ] `npm run test:e2e` runs all e2e tests and they pass
- [ ] `npm run test:cov` reports coverage; all service and controller files are covered
- [ ] All business rules in `CartService` (add, increment, remove on zero, total calculations) are covered by unit tests
- [ ] The `NotFoundException` path in `ProductsController` is covered
- [ ] No tests use `any` or skip TypeScript checks with `@ts-ignore`
- [ ] Tests are isolated — no test depends on the execution order of another

---

## Notes for Implementer

- This ticket depends on the **TypeScript migration ticket**. Jest should be configured with `ts-jest`, not Babel.
- This ticket depends on the **Cart feature ticket** — write cart tests once `CartService` and `CartController` exist.
- Use `Test.createTestingModule()` from `@nestjs/testing` for unit tests. Mock dependencies with `jest.fn()`.
- For e2e tests, use `supertest` with `app.getHttpServer()`. Close the app in `afterAll`.
- Keep test data (mock products, mock cart items) in a shared `test/fixtures.ts` file to avoid duplication.
