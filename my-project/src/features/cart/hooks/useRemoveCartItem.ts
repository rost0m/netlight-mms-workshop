import { useMutation, useQueryClient } from "@tanstack/react-query";

import axios from "axios";

import type { CartResponse } from "../types";

const CART_API = "http://localhost:3001";

interface RemoveCartItemPayload {
  sessionId: string;
  productId: number;
}

export function useRemoveCartItem() {
  const queryClient = useQueryClient();

  return useMutation<CartResponse, Error, RemoveCartItemPayload>({
    mutationFn: async ({ sessionId, productId }) => {
      const res = await axios.delete<CartResponse>(`${CART_API}/cart/${sessionId}/items/${productId}`);
      return res.data;
    },
    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({ queryKey: ["cart", variables.sessionId] });
    }
  });
}
