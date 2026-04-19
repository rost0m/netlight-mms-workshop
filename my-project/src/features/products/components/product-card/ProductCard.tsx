"use client";

import Image from "next/image";

import { Loader2, ShoppingCart } from "lucide-react";
import { toast } from "sonner";

import type { ElectronicProduct } from "@/features/products/data/electronics-data";
import { useAddToCart } from "@/features/cart";
import { useCartStore } from "@/stores";

import { Button, Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/ui";

type Props = {
  product: ElectronicProduct;
};

export function ProductCard({ product }: Props) {
  const addItem = useCartStore((s) => s.addItem);
  const addToCartMutation = useAddToCart();

  const handleAddToCart = () => {
    const sessionId = useCartStore.getState().sessionId;
    console.log("[Cart] sessionId:", sessionId);
    console.log("[Cart] mutation URL:", `http://localhost:3001/cart/${sessionId}/items`);

    addItem({
      productId: product.id,
      name: product.name,
      price: product.price,
      image: product.image
    });

    addToCartMutation.mutate(
      {
        sessionId,
        productId: product.id,
        name: product.name,
        price: product.price,
        image: product.image
      },
      {
        onSuccess: () => {
          toast.success(`${product.name} added to cart`);
        },
        onError: () => {
          toast.error("Failed to add item to cart");
        }
      }
    );
  };

  return (
    <Card className="flex flex-col justify-between gap-0 overflow-hidden">
      <div className="relative h-48 w-full">
        <Image
          src={product.image}
          alt={product.name}
          fill
          unoptimized
          className="object-cover"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        {product.badge && (
          <span className="absolute right-3 top-3 rounded-full bg-primary px-2 py-0.5 text-xs font-medium text-primary-foreground">
            {product.badge}
          </span>
        )}
      </div>

      <CardHeader className="pb-0">
        <CardTitle className="text-base">{product.name}</CardTitle>
        <span className="text-xs text-muted-foreground">{product.category}</span>
      </CardHeader>

      <CardContent className="py-4">
        <p className="text-sm text-muted-foreground">{product.description}</p>
      </CardContent>

      <CardFooter className="flex items-center justify-between border-t pt-4">
        <div className="flex flex-col">
          <span className="text-lg font-bold text-red-600">${product.price.toFixed(2)}</span>
          {product.originalPrice && (
            <span className="text-xs text-muted-foreground line-through">
              ${product.originalPrice.toFixed(2)}
            </span>
          )}
        </div>
        <Button
          size="sm"
          variant="outline"
          onClick={handleAddToCart}
          disabled={addToCartMutation.isPending}
        >
          {addToCartMutation.isPending ? (
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
          ) : (
            <ShoppingCart className="h-4 w-4" aria-hidden="true" />
          )}
          Add to Cart
        </Button>
      </CardFooter>
    </Card>
  );
}
