# [TICKET] Implement Cart Functionality (Add, Remove, Edit Quantity)

**Project:** MMS Workshop
**Issue Type:** Story
**Priority:** High
**Component:** Frontend, Backend
**Labels:** `cart`, `fullstack`, `feature`

---

## Summary

Implement end-to-end cart functionality allowing users to add products to their cart, remove items, and edit item quantities. This covers both the frontend (Zustand store, cart UI, wiring up existing buttons) and the backend (cart session endpoints).

---

## Background

The product listing page and product cards are already in place. The header has a cart icon with a hardcoded `"0"` badge, and each `ProductCard` has a non-functional "Add to Cart" button. The goal of this ticket is to make those interactive and backed by a proper cart state and API.

The frontend uses **Zustand** for client state (pattern established in `src/stores/counter.store.ts`), **TanStack Query** for server state, and an **Axios** client (`src/lib/api.ts`) for API calls. The backend is **NestJS** running on port `3001`.

---

## Goals

- Wire up the existing "Add to Cart" button in `ProductCard` to a working cart store
- Update the cart badge in the `Header` to reflect the real item count
- Build a cart page where users can review their cart, update quantities, and remove items
- Expose backend cart endpoints to persist cart state

---

## Scope

### Backend — New `CartModule`

Create a `cart` module with the following in-memory session cart (no database required for this ticket):

**Endpoints:**

| Method | Path | Description |
|---|---|---|
| `GET` | `/cart/:sessionId` | Get all items in the cart for a session |
| `POST` | `/cart/:sessionId/items` | Add a product to the cart (or increment qty if already present) |
| `PATCH` | `/cart/:sessionId/items/:productId` | Update the quantity of a cart item |
| `DELETE` | `/cart/:sessionId/items/:productId` | Remove an item from the cart |

**Data shape:**

```ts
// CartItem
{
  productId: number;
  name: string;
  price: number;
  image: string;
  quantity: number;
}

// Cart
{
  sessionId: string;
  items: CartItem[];
  totalItems: number;
  totalPrice: number;
}
```

**Business rules:**
- Adding an item that already exists in the cart increments its quantity
- Setting quantity to `0` via PATCH should remove the item
- `totalItems` is the sum of all quantities; `totalPrice` is the sum of `price × quantity`

**Files to create:**
- `src/cart/cart.module.ts`
- `src/cart/cart.controller.ts`
- `src/cart/cart.service.ts`
- `src/cart/dto/add-item.dto.ts`
- `src/cart/dto/update-item.dto.ts`

Register `CartModule` in `app.module.ts`.

> Note: If the TypeScript migration ticket has been completed, write these files in TypeScript. Otherwise, follow the existing JavaScript + Babel pattern.

---

### Frontend — Cart Store

Create a Zustand cart store following the pattern in `src/stores/counter.store.ts`.

**File:** `src/stores/cart.store.ts`

**State & actions:**

```ts
interface CartItem {
  productId: number;
  name: string;
  price: number;
  image: string;
  quantity: number;
}

interface CartState {
  sessionId: string;                          // uuid, generated once and persisted to localStorage
  items: CartItem[];
  totalItems: number;
  totalPrice: number;
  addItem: (product: CartItem) => void;
  removeItem: (productId: number) => void;
  updateQuantity: (productId: number, quantity: number) => void;
  clearCart: () => void;
}
```

Export the store from `src/stores/index.ts`.

---

### Frontend — API Hooks

Create TanStack Query hooks for cart operations under `src/features/cart/hooks/`.

**Files:**
- `useCart.ts` — `useQuery` to fetch cart by sessionId
- `useAddToCart.ts` — `useMutation` for POST
- `useUpdateCartItem.ts` — `useMutation` for PATCH
- `useRemoveCartItem.ts` — `useMutation` for DELETE

Each mutation should invalidate the `['cart', sessionId]` query key on success.

---

### Frontend — Wire Up Existing UI

**`ProductCard.tsx`** (`src/features/products/ProductCard.tsx`):
- Connect the "Add to Cart" button to `addItem` from the cart store and the `useAddToCart` mutation
- Show a loading state on the button while the mutation is in flight
- Show a success toast (Sonner is already configured) on successful add

**`Header.tsx`** (`src/components/layout/header/Header.tsx`):
- Replace the hardcoded `"0"` badge with `totalItems` from the cart store
- The cart icon button should navigate to `/cart`

---

### Frontend — Cart Page

**Route:** `src/app/[locale]/cart/page.tsx`

The page should display:

1. **Cart items list** — for each item:
   - Product image, name, unit price
   - Quantity selector (increment / decrement buttons, or an input)
   - Remove button
   - Line total (`price × quantity`)

2. **Cart summary** — sticky sidebar or bottom section:
   - Total item count
   - Total price
   - "Checkout" button (placeholder — out of scope, button can be disabled)

3. **Empty state** — if the cart is empty, show a message and a link back to `/products`

**Files to create:**
- `src/app/[locale]/cart/page.tsx`
- `src/features/cart/components/CartItemRow.tsx`
- `src/features/cart/components/CartSummary.tsx`
- `src/features/cart/components/EmptyCart.tsx`

Use existing shadcn/ui components (`Button`, `Card`, `Separator`, etc.) and Tailwind CSS.

---

## Out of Scope

- Checkout / payment flow
- User authentication or user-linked carts
- Persistent database storage (in-memory is sufficient for this ticket)
- Wishlist functionality
- Coupon / discount codes

---

## Acceptance Criteria

### Backend
- [ ] `GET /cart/:sessionId` returns a valid cart object (empty cart if session is new)
- [ ] `POST /cart/:sessionId/items` adds an item or increments quantity if already present
- [ ] `PATCH /cart/:sessionId/items/:productId` updates quantity; quantity `0` removes the item
- [ ] `DELETE /cart/:sessionId/items/:productId` removes the item from the cart
- [ ] `totalItems` and `totalPrice` are always correctly computed in the response

### Frontend
- [ ] Clicking "Add to Cart" on a `ProductCard` adds the item to the cart and shows a success toast
- [ ] The cart badge in the header reflects the real `totalItems` count
- [ ] The cart page lists all items with correct image, name, price, and quantity
- [ ] Incrementing / decrementing quantity on the cart page updates the item in real time
- [ ] Removing an item from the cart page deletes it from the store and the backend
- [ ] Navigating to `/cart` with an empty cart shows the empty state UI
- [ ] Cart state is preserved on page refresh (sessionId stored in localStorage)

---

## Notes for Implementer

- Generate the `sessionId` once on the client using `crypto.randomUUID()` and persist it to `localStorage`. Pass it in all cart API calls.
- The Axios client is already configured at `src/lib/api.ts` — use the `get`, `post`, `put`, and `del` helpers.
- Toasts use **Sonner** — call `toast.success("Added to cart")` etc. The `<Toaster>` is already mounted in the root layout.
- Follow the TypeScript conventions in `.cursor/rules/typescript.mdc`.
- The cart page route must include the `[locale]` segment to support i18n: `src/app/[locale]/cart/page.tsx`.
