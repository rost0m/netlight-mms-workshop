import { del, get, post, put } from "@/lib/api";

import { CartSchema, type Cart } from "@/features/cart/schemas/cart.schema";

export const getCart = async (signal?: AbortSignal): Promise<Cart> => {
  const data = await get<unknown>("/cart", { signal });
  return CartSchema.parse(data);
};

export const addToCart = async (productId: number, quantity = 1): Promise<Cart> => {
  const data = await post<unknown>("/cart/items", { productId, quantity });
  return CartSchema.parse(data);
};

export const updateCartItem = async (productId: number, quantity: number): Promise<Cart> => {
  const data = await put<unknown>(`/cart/items/${productId}`, { quantity });
  return CartSchema.parse(data);
};

export const removeCartItem = async (productId: number): Promise<Cart> => {
  const data = await del<unknown>(`/cart/items/${productId}`);
  return CartSchema.parse(data);
};

export const clearCart = async (): Promise<Cart> => {
  const data = await del<unknown>("/cart");
  return CartSchema.parse(data);
};
