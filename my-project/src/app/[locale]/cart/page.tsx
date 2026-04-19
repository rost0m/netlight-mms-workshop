"use client";

import { ArrowLeft, ShoppingCart } from "lucide-react";

import { Link } from "@/i18n/navigation";
import { useCartStore } from "@/stores";
import { CartItemRow, CartSummary, EmptyCart } from "@/features/cart";
import { Button, Separator } from "@/ui";

export default function CartPage() {
  const items = useCartStore((s) => s.items);

  if (items.length === 0) {
    return (
      <section className="container py-16">
        <EmptyCart />
      </section>
    );
  }

  return (
    <section className="container py-16">
      <div className="mb-8 flex items-center gap-3">
        <Button variant="ghost" size="sm" asChild>
          <Link href="/products">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Continue Shopping
          </Link>
        </Button>
      </div>

      <div className="mb-10 flex items-center gap-2">
        <ShoppingCart className="h-6 w-6 text-primary" aria-hidden="true" />
        <h1 className="text-3xl font-bold tracking-tight">Shopping Cart</h1>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <div className="divide-y">
            {items.map((item) => (
              <CartItemRow key={item.productId} item={item} />
            ))}
          </div>
          <Separator className="mt-4" />
        </div>

        <div>
          <CartSummary />
        </div>
      </div>
    </section>
  );
}
