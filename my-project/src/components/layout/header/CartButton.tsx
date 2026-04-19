"use client";

import { ShoppingCart } from "lucide-react";

import { Link } from "@/i18n/navigation";
import { useCartStore } from "@/stores";
import { Button } from "@/ui";

export function CartButton() {
  const totalItems = useCartStore((s) => s.totalItems);

  return (
    <Button variant="ghost" size="icon" className="relative" aria-label="Cart" asChild>
      <Link href="/cart">
        <ShoppingCart className="h-5 w-5" />
        <span className="absolute right-1.5 top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-red-600 text-[10px] font-bold text-white">
          {totalItems}
        </span>
      </Link>
    </Button>
  );
}
