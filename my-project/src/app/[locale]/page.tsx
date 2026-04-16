import { CategoryGrid, DealsSection, HeroBanner, ShopSection } from "@/features/landing";

export default function Home() {
  return (
    <div className="flex flex-col">
      <HeroBanner />
      <CategoryGrid />
      <DealsSection />
      <ShopSection />
    </div>
  );
}
