"use client";

import Image from "next/image";

import { Minus, Plus, Trash2 } from "lucide-react";

import type { CartItem } from "@/stores/cart.store";
import { useCartStore } from "@/stores";
import { useUpdateCartItem, useRemoveCartItem } from "@/features/cart";
import { Button } from "@/ui";

type Props = {
  item: CartItem;
};

export function CartItemRow({ item }: Props) {
  const sessionId = useCartStore((s) => s.sessionId);
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const removeItem = useCartStore((s) => s.removeItem);
  const updateMutation = useUpdateCartItem();
  const removeMutation = useRemoveCartItem();

  const handleIncrement = () => {
    const newQty = item.quantity + 1;
    updateQuantity(item.productId, newQty);
    updateMutation.mutate({ sessionId, productId: item.productId, quantity: newQty });
  };

  const handleDecrement = () => {
    const newQty = item.quantity - 1;
    if (newQty <= 0) {
      handleRemove();
      return;
    }
    updateQuantity(item.productId, newQty);
    updateMutation.mutate({ sessionId, productId: item.productId, quantity: newQty });
  };

  const handleRemove = () => {
    removeItem(item.productId);
    removeMutation.mutate({ sessionId, productId: item.productId });
  };

  return (
    <div className="flex items-center gap-4 py-4">
      <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-md border">
        <Image
          src={item.image}
          alt={item.name}
          fill
          unoptimized
          className="object-cover"
          sizes="80px"
        />
      </div>

      <div className="flex flex-1 flex-col gap-1">
        <h3 className="font-medium">{item.name}</h3>
        <p className="text-sm text-muted-foreground">${item.price.toFixed(2)} each</p>
      </div>

      <div className="flex items-center gap-2">
        <Button
          variant="outline"
          size="icon"
          className="h-8 w-8"
          onClick={handleDecrement}
          aria-label="Decrease quantity"
        >
          <Minus className="h-3 w-3" />
        </Button>
        <span className="w-8 text-center text-sm font-medium">{item.quantity}</span>
        <Button
          variant="outline"
          size="icon"
          className="h-8 w-8"
          onClick={handleIncrement}
          aria-label="Increase quantity"
        >
          <Plus className="h-3 w-3" />
        </Button>
      </div>

      <div className="w-24 text-right font-medium">
        ${(item.price * item.quantity).toFixed(2)}
      </div>

      <Button
        variant="ghost"
        size="icon"
        className="h-8 w-8 text-muted-foreground hover:text-destructive"
        onClick={handleRemove}
        aria-label={`Remove ${item.name}`}
      >
        <Trash2 className="h-4 w-4" />
      </Button>
    </div>
  );
}
