import { useMutation, useQueryClient } from "@tanstack/react-query";

import axios from "axios";

import type { CartResponse } from "../types";

const CART_API = "http://localhost:3001";

interface UpdateCartItemPayload {
  sessionId: string;
  productId: number;
  quantity: number;
}

export function useUpdateCartItem() {
  const queryClient = useQueryClient();

  return useMutation<CartResponse, Error, UpdateCartItemPayload>({
    mutationFn: async ({ sessionId, productId, quantity }) => {
      const res = await axios.patch<CartResponse>(`${CART_API}/cart/${sessionId}/items/${productId}`, { quantity });
      return res.data;
    },
    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({ queryKey: ["cart", variables.sessionId] });
    }
  });
}
