import { z } from "zod";

export const CartItemSchema = z.object({
  productId: z.number(),
  name: z.string(),
  price: z.number(),
  image: z.string(),
  quantity: z.number()
});

export const CartSchema = z.object({
  items: z.array(CartItemSchema),
  total: z.number()
});

export type CartItem = z.infer<typeof CartItemSchema>;
export type Cart = z.infer<typeof CartSchema>;
