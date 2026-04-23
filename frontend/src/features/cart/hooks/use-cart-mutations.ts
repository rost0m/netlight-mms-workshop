import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import {
  addToCart,
  clearCart,
  removeCartItem,
  updateCartItem
} from "@/features/cart/api/cart.api";
import { cartKeys } from "@/features/cart/api/cart-keys";

export function useAddToCart() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ productId, quantity }: { productId: number; quantity?: number }) =>
      addToCart(productId, quantity),
    onSuccess: (data) => {
      queryClient.setQueryData(cartKeys.detail(), data);
      toast.success("Added to cart");
    },
    onError: () => {
      toast.error("Failed to add to cart");
    }
  });
}

export function useUpdateCartItem() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ productId, quantity }: { productId: number; quantity: number }) =>
      updateCartItem(productId, quantity),
    onSuccess: (data) => {
      queryClient.setQueryData(cartKeys.detail(), data);
    },
    onError: () => {
      toast.error("Failed to update cart");
    }
  });
}

export function useRemoveCartItem() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (productId: number) => removeCartItem(productId),
    onSuccess: (data) => {
      queryClient.setQueryData(cartKeys.detail(), data);
      toast.success("Item removed");
    },
    onError: () => {
      toast.error("Failed to remove item");
    }
  });
}

export function useClearCart() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: clearCart,
    onSuccess: (data) => {
      queryClient.setQueryData(cartKeys.detail(), data);
      toast.success("Cart cleared");
    },
    onError: () => {
      toast.error("Failed to clear cart");
    }
  });
}
