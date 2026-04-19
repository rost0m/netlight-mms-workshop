import { useMutation, useQueryClient } from "@tanstack/react-query";

import axios from "axios";

import type { CartResponse } from "../types";

const CART_API = "http://localhost:3001";

interface AddToCartPayload {
  sessionId: string;
  productId: number;
  name: string;
  price: number;
  image: string;
}

export function useAddToCart() {
  const queryClient = useQueryClient();

  return useMutation<CartResponse, Error, AddToCartPayload>({
    mutationFn: async ({ sessionId, ...body }) => {
      const res = await axios.post<CartResponse>(`${CART_API}/cart/${sessionId}/items`, body);
      return res.data;
    },
    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({ queryKey: ["cart", variables.sessionId] });
    }
  });
}
