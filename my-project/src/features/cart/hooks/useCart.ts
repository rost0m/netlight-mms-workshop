import { useQuery } from "@tanstack/react-query";

import axios from "axios";

import type { CartResponse } from "../types";

const CART_API = "http://localhost:3001";

export function useCart(sessionId: string) {
  return useQuery<CartResponse>({
    queryKey: ["cart", sessionId],
    queryFn: async () => {
      const res = await axios.get<CartResponse>(`${CART_API}/cart/${sessionId}`);
      return res.data;
    },
    enabled: !!sessionId
  });
}
