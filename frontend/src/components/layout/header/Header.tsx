"use client";

import { ShoppingCart, Search, MapPin, Heart } from "lucide-react";

import { Link } from "@/i18n/navigation";

import { CartDrawer } from "@/features/cart/components/cart-drawer";
import { useCart } from "@/features/cart/hooks/use-cart";
import { useCartStore } from "@/features/cart/stores/cart.store";
import { Button } from "@/ui";
import { LocaleSwitcher, ThemeSwitcher } from "@/components/shared";

const navLinks = [
  { label: "Smartphones", href: "/products" },
  { label: "TVs & Audio", href: "/products" },
  { label: "Laptops", href: "/products" },
  { label: "Gaming", href: "/products" },
  { label: "Accessories", href: "/products" }
];

export const Header = () => {
  const { toggleCart } = useCartStore();
  const { data: cart } = useCart();
  const itemCount = cart?.items.reduce((sum, i) => sum + i.quantity, 0) ?? 0;

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background shadow-sm">
      {/* Top utility bar */}
      <div className="border-b bg-muted/50">
        <div className="container flex h-9 items-center justify-between">
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <MapPin className="h-3 w-3" aria-hidden="true" />
            <span>Free shipping on orders over $99</span>
          </div>
          <div className="flex items-center gap-2">
            <ThemeSwitcher />
            <LocaleSwitcher />
          </div>
        </div>
      </div>

      {/* Main header row */}
      <div className="container flex h-16 items-center gap-4">
        {/* Logo */}
        <Link href="/" className="shrink-0">
          <span className="rounded-md bg-red-600 px-2.5 py-1.5 text-xl font-extrabold tracking-tight text-white">
            ELECTRO
          </span>
          <span className="ml-1 text-xl font-extrabold tracking-tight">SHOP</span>
        </Link>

        {/* Search bar */}
        <div className="relative flex flex-1 items-center">
          <Search
            className="absolute left-3 h-4 w-4 text-muted-foreground"
            aria-hidden="true"
          />
          <input
            type="search"
            placeholder="Search for products, brands…"
            className="h-10 w-full rounded-full border bg-muted/50 pl-9 pr-4 text-sm outline-none ring-offset-background transition focus:ring-2 focus:ring-red-500 focus:ring-offset-1"
          />
        </div>

        {/* Actions */}
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="icon" aria-label="Wishlist">
            <Heart className="h-5 w-5" />
          </Button>
          <Button variant="ghost" size="icon" className="relative" aria-label="Cart" onClick={toggleCart}>
            <ShoppingCart className="h-5 w-5" />
            {itemCount > 0 && (
              <span className="absolute right-1.5 top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-red-600 text-[10px] font-bold text-white">
                {itemCount}
              </span>
            )}
          </Button>
        </div>
      </div>

      {/* Category nav */}
      <div className="border-t">
        <div className="container flex h-10 items-center gap-6 overflow-x-auto">
          {navLinks.map(({ label, href }) => (
            <Link
              key={label}
              href={href}
              prefetch={false}
              className="shrink-0 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {label}
            </Link>
          ))}
        </div>
      </div>
      <CartDrawer />
    </header>
  );
};
