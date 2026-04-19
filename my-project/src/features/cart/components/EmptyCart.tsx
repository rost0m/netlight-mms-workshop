import { ShoppingCart } from "lucide-react";

import { Link } from "@/i18n/navigation";
import { Button } from "@/ui";

export function EmptyCart() {
  return (
    <div className="flex flex-col items-center justify-center gap-4 py-16">
      <ShoppingCart className="h-16 w-16 text-muted-foreground" />
      <h2 className="text-xl font-semibold">Your cart is empty</h2>
      <p className="text-muted-foreground">
        Looks like you haven&apos;t added any items to your cart yet.
      </p>
      <Button asChild>
        <Link href="/products">Browse Products</Link>
      </Button>
    </div>
  );
}
