"use client";

import {
  Cpu,
  Gamepad2,
  Headphones,
  Laptop,
  Smartphone,
  Tv,
  Watch,
  Zap
} from "lucide-react";

import { Link } from "@/i18n/navigation";

const categories = [
  { label: "Smartphones", icon: Smartphone, color: "bg-orange-50 text-orange-600 dark:bg-orange-950 dark:text-orange-400" },
  { label: "TVs & Audio", icon: Tv, color: "bg-sky-50 text-sky-600 dark:bg-sky-950 dark:text-sky-400" },
  { label: "Laptops", icon: Laptop, color: "bg-emerald-50 text-emerald-600 dark:bg-emerald-950 dark:text-emerald-400" },
  { label: "Gaming", icon: Gamepad2, color: "bg-violet-50 text-violet-600 dark:bg-violet-950 dark:text-violet-400" },
  { label: "Headphones", icon: Headphones, color: "bg-indigo-50 text-indigo-600 dark:bg-indigo-950 dark:text-indigo-400" },
  { label: "Wearables", icon: Watch, color: "bg-pink-50 text-pink-600 dark:bg-pink-950 dark:text-pink-400" },
  { label: "Accessories", icon: Zap, color: "bg-amber-50 text-amber-600 dark:bg-amber-950 dark:text-amber-400" },
  { label: "Components", icon: Cpu, color: "bg-teal-50 text-teal-600 dark:bg-teal-950 dark:text-teal-400" }
] as const;

export function CategoryGrid() {
  return (
    <section className="w-full border-b bg-background py-10">
      <div className="container">
        <h2 className="mb-6 text-xl font-bold">Shop by Category</h2>
        <div className="grid grid-cols-4 gap-3 sm:grid-cols-8">
          {categories.map(({ label, icon: Icon, color }) => (
            <Link
              key={label}
              href="/products"
              className="group flex flex-col items-center gap-2 rounded-xl border p-3 transition-shadow hover:shadow-md"
            >
              <div className={`rounded-full p-3 ${color} transition-transform group-hover:scale-110`}>
                <Icon className="h-6 w-6" aria-hidden="true" />
              </div>
              <span className="text-center text-xs font-medium leading-tight">{label}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
