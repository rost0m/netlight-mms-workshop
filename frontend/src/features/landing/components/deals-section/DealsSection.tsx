"use client";

import Image from "next/image";

import { ArrowRight } from "lucide-react";

import { Link } from "@/i18n/navigation";

import { Button } from "@/ui";
import { electronicsProducts } from "@/features/products/data/electronics-data";

const deals = electronicsProducts.filter((p) => p.originalPrice !== undefined);

function discountPct(price: number, original: number) {
  return Math.round((1 - price / original) * 100);
}

export function DealsSection() {
  return (
    <section className="w-full bg-muted/40 py-12">
      <div className="container">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold">Top Deals</h2>
            <p className="text-sm text-muted-foreground">Limited-time offers — don&apos;t miss out</p>
          </div>
          <Button variant="ghost" asChild className="gap-1 font-semibold text-red-600 hover:text-red-700">
            <Link href="/products">
              All deals <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {deals.map((product) => (
            <Link
              key={product.id}
              href="/products"
              className="group flex flex-col overflow-hidden rounded-xl border bg-background transition-shadow hover:shadow-md"
            >
              <div className="relative h-44">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  unoptimized
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
                <span className="absolute left-3 top-3 rounded-full bg-red-600 px-2 py-0.5 text-xs font-bold text-white">
                  -{discountPct(product.price, product.originalPrice!)}%
                </span>
              </div>

              <div className="flex flex-1 flex-col gap-1 p-4">
                <span className="text-xs text-muted-foreground">{product.category}</span>
                <p className="line-clamp-2 text-sm font-semibold leading-snug">{product.name}</p>
                <div className="mt-auto pt-3">
                  <span className="text-lg font-bold text-red-600">${product.price.toFixed(2)}</span>
                  <span className="ml-2 text-sm text-muted-foreground line-through">
                    ${product.originalPrice!.toFixed(2)}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
