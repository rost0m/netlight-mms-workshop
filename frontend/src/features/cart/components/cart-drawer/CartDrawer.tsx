"use client";

import { ShoppingBag, X } from "lucide-react";

import { useCart } from "@/features/cart/hooks/use-cart";
import { useCartStore } from "@/features/cart/stores/cart.store";
import { CartItem } from "../cart-item/CartItem";
import { CartSummary } from "../cart-summary/CartSummary";
import { Button } from "@/ui";

export function CartDrawer() {
  const { isCartOpen, closeCart } = useCartStore();
  const { data: cart } = useCart();

  return (
    <>
      {isCartOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50"
          onClick={closeCart}
          aria-hidden="true"
        />
      )}

      <div
        className={`fixed right-0 top-0 z-50 flex h-full w-full max-w-sm flex-col bg-background shadow-xl transition-transform duration-300 ${
          isCartOpen ? "translate-x-0" : "translate-x-full"
        }`}
        role="dialog"
        aria-label="Shopping cart"
        aria-modal="true"
      >
        <div className="flex items-center justify-between border-b p-4">
          <h2 className="text-lg font-semibold">Shopping Cart</h2>
          <Button variant="ghost" size="icon" onClick={closeCart} aria-label="Close cart">
            <X className="h-5 w-5" />
          </Button>
        </div>

        <div className="flex-1 overflow-y-auto p-4">
          {!cart?.items.length ? (
            <div className="flex h-full flex-col items-center justify-center gap-3 text-muted-foreground">
              <ShoppingBag className="h-12 w-12" aria-hidden="true" />
              <p className="text-sm">Your cart is empty</p>
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              {cart.items.map((item) => (
                <CartItem key={item.productId} item={item} />
              ))}
            </div>
          )}
        </div>

        {cart && cart.items.length > 0 && <CartSummary cart={cart} />}
      </div>
    </>
  );
}
