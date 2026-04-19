import type { CartItem } from "@/stores/cart.store";

export interface CartResponse {
  sessionId: string;
  items: CartItem[];
  totalItems: number;
  totalPrice: number;
}
