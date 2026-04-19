import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface CartItem {
  productId: number;
  name: string;
  price: number;
  image: string;
  quantity: number;
}

export interface CartState {
  sessionId: string;
  items: CartItem[];
  totalItems: number;
  totalPrice: number;
  addItem: (product: Omit<CartItem, "quantity">) => void;
  removeItem: (productId: number) => void;
  updateQuantity: (productId: number, quantity: number) => void;
  clearCart: () => void;
}

function getOrCreateSessionId(): string {
  if (typeof window === "undefined") return "";
  let id = localStorage.getItem("cart-session-id");
  if (!id) {
    id = crypto.randomUUID();
    localStorage.setItem("cart-session-id", id);
  }
  return id;
}

function computeTotals(items: CartItem[]) {
  return {
    totalItems: items.reduce((sum, i) => sum + i.quantity, 0),
    totalPrice: items.reduce((sum, i) => sum + i.price * i.quantity, 0)
  };
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      sessionId: typeof window !== "undefined" ? getOrCreateSessionId() : "",
      items: [],
      totalItems: 0,
      totalPrice: 0,

      addItem: (product) =>
        set((state) => {
          const existing = state.items.find((i) => i.productId === product.productId);
          const items = existing
            ? state.items.map((i) =>
                i.productId === product.productId ? { ...i, quantity: i.quantity + 1 } : i
              )
            : [...state.items, { ...product, quantity: 1 }];
          return { items, ...computeTotals(items) };
        }),

      removeItem: (productId) =>
        set((state) => {
          const items = state.items.filter((i) => i.productId !== productId);
          return { items, ...computeTotals(items) };
        }),

      updateQuantity: (productId, quantity) =>
        set((state) => {
          if (quantity <= 0) {
            const items = state.items.filter((i) => i.productId !== productId);
            return { items, ...computeTotals(items) };
          }
          const items = state.items.map((i) =>
            i.productId === productId ? { ...i, quantity } : i
          );
          return { items, ...computeTotals(items) };
        }),

      clearCart: () => set({ items: [], totalItems: 0, totalPrice: 0 })
    }),
    {
      name: "cart-storage",
      onRehydrateStorage: () => () => {
        const sid = getOrCreateSessionId();
        if (sid) {
          useCartStore.setState({ sessionId: sid });
        }
      },
      partialize: (state) => ({
        items: state.items,
        totalItems: state.totalItems,
        totalPrice: state.totalPrice
      })
    }
  )
);
