import { useQuery } from "@tanstack/react-query";

import { getCart } from "@/features/cart/api/cart.api";
import { cartKeys } from "@/features/cart/api/cart-keys";

export function useCart() {
  return useQuery({
    queryKey: cartKeys.detail(),
    queryFn: ({ signal }) => getCart(signal)
  });
}
