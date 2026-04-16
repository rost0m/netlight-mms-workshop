# [TICKET] Add Swagger API Documentation to Backend

**Project:** MMS Workshop
**Issue Type:** Task
**Priority:** Medium
**Component:** Backend
**Labels:** `swagger`, `documentation`, `api`, `dx`

---

## Summary

Set up Swagger (OpenAPI 3.0) documentation for the NestJS backend API, covering all existing and upcoming endpoints so that frontend developers and API consumers have a clear, interactive reference.

---

## Background

The backend currently exposes product and cart endpoints with no API documentation. Developers must read the source code to understand request/response shapes, required parameters, and error responses. NestJS has first-class Swagger support via `@nestjs/swagger`, which generates an interactive OpenAPI UI with minimal boilerplate.

This ticket should be completed **after** the TypeScript migration ticket, as `@nestjs/swagger` decorators require TypeScript to generate accurate schema definitions from DTOs.

---

## Goals

- Install and configure `@nestjs/swagger` in the NestJS app
- Expose an interactive Swagger UI at `/api/docs`
- Annotate all controllers, DTOs, and response shapes with OpenAPI decorators
- Document all current endpoints: Products and Cart modules

---

## Scope

### Setup

**Install dependencies:**

```bash
npm install @nestjs/swagger swagger-ui-express
```

**Configure in `src/main.ts`:**

```ts
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';

const config = new DocumentBuilder()
  .setTitle('MMS Workshop API')
  .setDescription('REST API for the MMS Workshop e-commerce app')
  .setVersion('1.0')
  .addTag('products')
  .addTag('cart')
  .build();

const document = SwaggerModule.createDocument(app, config);
SwaggerModule.setup('api/docs', app, document);
```

Swagger UI will be available at: `http://localhost:3001/api/docs`

---

### Products Module

**Controller** (`src/products/products.controller.ts`):

- `@ApiTags('products')` on the controller class
- `GET /products`:
  - `@ApiOperation({ summary: 'Get all products' })`
  - `@ApiOkResponse({ type: [ProductDto] })`
- `GET /products/:id`:
  - `@ApiOperation({ summary: 'Get a product by ID' })`
  - `@ApiParam({ name: 'id', type: Number })`
  - `@ApiOkResponse({ type: ProductDto })`
  - `@ApiNotFoundResponse({ description: 'Product not found' })`

**DTO** — create `src/products/dto/product.dto.ts` if not already present from the TypeScript migration:

```ts
export class ProductDto {
  @ApiProperty() id: number;
  @ApiProperty() name: string;
  @ApiProperty() price: number;
  @ApiPropertyOptional() originalPrice?: number;
  @ApiProperty() category: string;
  @ApiProperty() description: string;
  @ApiProperty() image: string;
  @ApiPropertyOptional() badge?: string;
}
```

---

### Cart Module

Document all four cart endpoints (to be implemented in the cart feature ticket).

**Controller** (`src/cart/cart.controller.ts`):

- `@ApiTags('cart')` on the controller class
- `GET /cart/:sessionId`:
  - `@ApiOperation({ summary: 'Get cart for a session' })`
  - `@ApiParam({ name: 'sessionId', type: String })`
  - `@ApiOkResponse({ type: CartDto })`
- `POST /cart/:sessionId/items`:
  - `@ApiOperation({ summary: 'Add an item to the cart' })`
  - `@ApiBody({ type: AddItemDto })`
  - `@ApiCreatedResponse({ type: CartDto })`
- `PATCH /cart/:sessionId/items/:productId`:
  - `@ApiOperation({ summary: 'Update quantity of a cart item' })`
  - `@ApiParam({ name: 'productId', type: Number })`
  - `@ApiBody({ type: UpdateItemDto })`
  - `@ApiOkResponse({ type: CartDto })`
- `DELETE /cart/:sessionId/items/:productId`:
  - `@ApiOperation({ summary: 'Remove an item from the cart' })`
  - `@ApiOkResponse({ type: CartDto })`

**DTOs to annotate:**

`AddItemDto`:
```ts
export class AddItemDto {
  @ApiProperty() productId: number;
  @ApiProperty() name: string;
  @ApiProperty() price: number;
  @ApiProperty() image: string;
  @ApiProperty({ default: 1 }) quantity: number;
}
```

`UpdateItemDto`:
```ts
export class UpdateItemDto {
  @ApiProperty({ minimum: 0 }) quantity: number;
}
```

`CartItemDto`:
```ts
export class CartItemDto {
  @ApiProperty() productId: number;
  @ApiProperty() name: string;
  @ApiProperty() price: number;
  @ApiProperty() image: string;
  @ApiProperty() quantity: number;
}
```

`CartDto`:
```ts
export class CartDto {
  @ApiProperty() sessionId: string;
  @ApiProperty({ type: [CartItemDto] }) items: CartItemDto[];
  @ApiProperty() totalItems: number;
  @ApiProperty() totalPrice: number;
}
```

---

## Out of Scope

- Authentication / API key setup in Swagger
- Generating a client SDK from the OpenAPI spec
- Documenting non-REST transports (WebSockets, gRPC)

---

## Acceptance Criteria

- [ ] `npm run start:dev` starts without errors after changes
- [ ] Swagger UI is accessible at `http://localhost:3001/api/docs`
- [ ] All Products endpoints are listed with correct request params and response schemas
- [ ] All Cart endpoints are listed with correct request bodies and response schemas
- [ ] `404` response is documented for `GET /products/:id`
- [ ] No endpoint is missing a summary or response type
- [ ] DTOs use `@ApiProperty` so all fields are visible in the schema panel

---

## Notes for Implementer

- This ticket depends on the **TypeScript migration ticket** — `@nestjs/swagger` decorators only work correctly with TypeScript classes and decorators.
- If the cart feature ticket has not yet been merged, annotate the cart controller speculatively and update once it lands.
- Do not expose the Swagger UI in production. Guard it with an env check in `main.ts`:

```ts
if (process.env.NODE_ENV !== 'production') {
  SwaggerModule.setup('api/docs', app, document);
}
```
