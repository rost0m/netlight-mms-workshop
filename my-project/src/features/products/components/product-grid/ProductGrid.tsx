import type { ElectronicProduct } from "@/features/products/data/electronics-data";
import { ProductCard } from "@/features/products/components/product-card";

type Props = {
  products: ElectronicProduct[];
};

export function ProductGrid({ products }: Props) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
