"use client";

import { Link } from "@/i18n/navigation";

import { Button } from "@/ui";

export function HeroBanner() {
  return (
    <section className="w-full bg-red-600">
      <div className="container flex flex-col items-start justify-between gap-8 py-14 md:flex-row md:items-center">
        <div className="flex flex-col gap-4">
          <span className="w-fit rounded-full bg-yellow-400 px-3 py-1 text-xs font-bold uppercase tracking-widest text-black">
            Limited Time
          </span>
          <h1 className="max-w-xl text-4xl font-extrabold leading-tight text-white lg:text-5xl">
            Up to <span className="text-yellow-400">50% Off</span>
            <br />
            Top Electronics
          </h1>
          <p className="max-w-md text-base text-red-100">
            Smartphones, laptops, TVs, audio gear and more — massive savings on hundreds of
            products. Free shipping on orders over $99.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button
              asChild
              className="bg-white font-bold text-red-600 hover:bg-red-50"
              size="lg"
            >
              <Link href="/products">Shop Now</Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-white text-white hover:bg-red-700 hover:text-white"
            >
              <Link href="/products">View All Deals</Link>
            </Button>
          </div>
        </div>

        <div className="flex flex-wrap gap-4 md:flex-col">
          {[
            { value: "50%", label: "Max Discount" },
            { value: "500+", label: "Products" },
            { value: "$99", label: "Free Shipping From" }
          ].map(({ value, label }) => (
            <div
              key={label}
              className="flex flex-col items-center rounded-xl bg-red-700/60 px-6 py-4 text-white"
            >
              <span className="text-3xl font-extrabold text-yellow-400">{value}</span>
              <span className="text-sm text-red-100">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
