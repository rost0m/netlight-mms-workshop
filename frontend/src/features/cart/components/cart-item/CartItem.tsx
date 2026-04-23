"use client";

import Image from "next/image";

import { Minus, Plus, Trash2 } from "lucide-react";

import type { CartItem as CartItemType } from "@/features/cart/schemas/cart.schema";
import { useRemoveCartItem, useUpdateCartItem } from "@/features/cart/hooks/use-cart-mutations";

import { Button } from "@/ui";

type Props = {
  item: CartItemType;
};

export function CartItem({ item }: Props) {
  const { mutate: updateItem, isPending: isUpdating } = useUpdateCartItem();
  const { mutate: removeItem, isPending: isRemoving } = useRemoveCartItem();

  return (
    <div className="flex gap-3 rounded-lg border p-3">
      <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-md">
        <Image
          src={item.image}
          alt={item.name}
          fill
          unoptimized
          className="object-cover"
          sizes="64px"
        />
      </div>

      <div className="flex flex-1 flex-col gap-1">
        <p className="text-sm font-medium leading-tight">{item.name}</p>
        <p className="text-sm font-bold text-red-600">${item.price.toFixed(2)}</p>

        <div className="mt-auto flex items-center justify-between">
          <div className="flex items-center gap-1">
            <Button
              variant="outline"
              size="icon"
              className="h-6 w-6"
              onClick={() => updateItem({ productId: item.productId, quantity: item.quantity - 1 })}
              disabled={isUpdating || item.quantity <= 1}
              aria-label="Decrease quantity"
            >
              <Minus className="h-3 w-3" />
            </Button>
            <span className="w-6 text-center text-sm">{item.quantity}</span>
            <Button
              variant="outline"
              size="icon"
              className="h-6 w-6"
              onClick={() => updateItem({ productId: item.productId, quantity: item.quantity + 1 })}
              disabled={isUpdating}
              aria-label="Increase quantity"
            >
              <Plus className="h-3 w-3" />
            </Button>
          </div>

          <Button
            variant="ghost"
            size="icon"
            className="h-6 w-6 text-muted-foreground hover:text-destructive"
            onClick={() => removeItem(item.productId)}
            disabled={isRemoving}
            aria-label="Remove item"
          >
            <Trash2 className="h-3 w-3" />
          </Button>
        </div>
      </div>
    </div>
  );
}
