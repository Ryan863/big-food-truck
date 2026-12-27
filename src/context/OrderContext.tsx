"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { MenuItem, PortionSize } from "@/data/menu";

export interface CartItem {
  cartKey: string;
  item: MenuItem;
  size?: PortionSize;
  quantity: number;
}

interface OrderContextValue {
  items: CartItem[];
  totalCount: number;
  isDrawerOpen: boolean;
  lastAddedLabel: string | null;
  addItem: (item: MenuItem, size?: PortionSize) => void;
  updateQuantity: (cartKey: string, delta: number) => void;
  removeItem: (cartKey: string) => void;
  clearCart: () => void;
  openDrawer: () => void;
  closeDrawer: () => void;
}

const OrderContext = createContext<OrderContextValue | undefined>(undefined);

export function OrderProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [lastAddedLabel, setLastAddedLabel] = useState<string | null>(null);

  const addItem = useCallback((item: MenuItem, size?: PortionSize) => {
    const resolvedSize = item.sizes ? size ?? item.sizes[0] : undefined;
    const cartKey = resolvedSize ? `${item.id}::${resolvedSize}` : item.id;

    setItems((prev) => {
      const existing = prev.find((entry) => entry.cartKey === cartKey);
      if (existing) {
        return prev.map((entry) =>
          entry.cartKey === cartKey
            ? { ...entry, quantity: entry.quantity + 1 }
            : entry
        );
      }
      return [...prev, { cartKey, item, size: resolvedSize, quantity: 1 }];
    });

    const label = resolvedSize ? `${item.name} (${resolvedSize})` : item.name;
    setLastAddedLabel(label);
  }, []);

  const updateQuantity = useCallback((cartKey: string, delta: number) => {
    setItems((prev) =>
      prev
        .map((entry) =>
          entry.cartKey === cartKey
            ? { ...entry, quantity: entry.quantity + delta }
            : entry
        )
        .filter((entry) => entry.quantity > 0)
    );
  }, []);

  const removeItem = useCallback((cartKey: string) => {
    setItems((prev) => prev.filter((entry) => entry.cartKey !== cartKey));
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const openDrawer = useCallback(() => setIsDrawerOpen(true), []);
  const closeDrawer = useCallback(() => setIsDrawerOpen(false), []);

  const totalCount = useMemo(
    () => items.reduce((sum, entry) => sum + entry.quantity, 0),
    [items]
  );

  const value = useMemo<OrderContextValue>(
    () => ({
      items,
      totalCount,
      isDrawerOpen,
      lastAddedLabel,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
      openDrawer,
      closeDrawer,
    }),
    [
      items,
      totalCount,
      isDrawerOpen,
      lastAddedLabel,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
      openDrawer,
      closeDrawer,
    ]
  );

  return (
    <OrderContext.Provider value={value}>{children}</OrderContext.Provider>
  );
}

export function useOrder() {
  const ctx = useContext(OrderContext);
  if (!ctx) {
    throw new Error("useOrder deve ser usado dentro de OrderProvider.");
  }
  return ctx;
}
