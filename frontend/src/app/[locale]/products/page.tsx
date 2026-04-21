import type { Metadata } from "next";

import Link from "next/link";

import { ArrowLeft, Zap } from "lucide-react";

import { Button } from "@/ui";
import { ProductGrid } from "@/features/products";
import { electronicsProducts } from "@/features/products/data/electronics-data";

export const metadata: Metadata = {
  title: "Electronics — Shop",
  description: "Browse our wide selection of electronic products."
};

export default function ProductsPage() {
  return (
    <section className="container py-16">
      <div className="mb-8 flex items-center gap-3">
        <Button variant="ghost" size="sm" asChild>
          <Link href="/">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Home
          </Link>
        </Button>
      </div>

      <div className="mb-10 space-y-2">
        <div className="flex items-center gap-2">
          <Zap className="h-6 w-6 text-primary" aria-hidden="true" />
          <h1 className="text-3xl font-bold tracking-tight">Electronics</h1>
        </div>
        <p className="text-muted-foreground">
          {electronicsProducts.length} products — free shipping on orders over $99
        </p>
      </div>

      <ProductGrid products={electronicsProducts} />
    </section>
  );
}
