"use client";

import { useCartStore } from "@/stores";
import { Button, Card, CardContent, CardHeader, CardTitle, Separator } from "@/ui";

export function CartSummary() {
  const totalItems = useCartStore((s) => s.totalItems);
  const totalPrice = useCartStore((s) => s.totalPrice);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Order Summary</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Items ({totalItems})</span>
          <span>${totalPrice.toFixed(2)}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Shipping</span>
          <span>{totalPrice >= 99 ? "Free" : "$9.99"}</span>
        </div>
        <Separator />
        <div className="flex justify-between font-medium">
          <span>Total</span>
          <span>${(totalPrice >= 99 ? totalPrice : totalPrice + 9.99).toFixed(2)}</span>
        </div>
        <Button className="w-full" disabled>
          Checkout
        </Button>
        <p className="text-center text-xs text-muted-foreground">
          Checkout is not available yet
        </p>
      </CardContent>
    </Card>
  );
}
