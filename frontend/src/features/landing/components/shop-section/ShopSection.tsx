"use client";

import { useTranslations } from "next-intl";
import { Zap } from "lucide-react";

import { Link } from "@/i18n/navigation";

import { Button } from "@/ui";
import { ProductCard } from "@/features/products";
import { featuredElectronics } from "@/features/products/data/electronics-data";

export function ShopSection() {
  const t = useTranslations("ShopSection");

  return (
    <section className="w-full py-16">
      <div className="container">
        <div className="mb-8 flex flex-col items-center justify-between gap-4 sm:flex-row">
          <div className="space-y-1 text-center sm:text-left">
            <div className="flex items-center justify-center gap-2 sm:justify-start">
              <Zap className="h-5 w-5 text-primary" aria-hidden="true" />
              <h2 className="text-2xl font-semibold tracking-tight">{t("title")}</h2>
            </div>
            <p className="text-muted-foreground">{t("description")}</p>
          </div>

          <Button asChild>
            <Link href="/products">{t("viewAll")}</Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {featuredElectronics.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
