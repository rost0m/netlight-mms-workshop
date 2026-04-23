"use client";

import type { Cart } from "@/features/cart/schemas/cart.schema";
import { useClearCart } from "@/features/cart/hooks/use-cart-mutations";

import { Button, Separator } from "@/ui";

type Props = {
  cart: Cart;
};

export function CartSummary({ cart }: Props) {
  const { mutate: clearCart, isPending } = useClearCart();

  return (
    <div className="border-t p-4">
      <div className="flex items-center justify-between py-2">
        <span className="text-sm text-muted-foreground">
          {cart.items.reduce((sum, i) => sum + i.quantity, 0)} items
        </span>
        <span className="text-lg font-bold">${cart.total.toFixed(2)}</span>
      </div>
      <Separator className="my-2" />
      <div className="flex flex-col gap-2">
        <Button className="w-full">Checkout</Button>
        <Button
          variant="outline"
          className="w-full"
          onClick={() => clearCart()}
          disabled={isPending}
        >
          Clear cart
        </Button>
      </div>
    </div>
  );
}
