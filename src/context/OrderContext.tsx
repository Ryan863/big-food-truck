"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  calculateOrderTotals,
  resolveUnitPrice,
  type AddonOption,
  type MenuItem,
  type PortionSize,
} from "@/data/menu";

export interface CartItem {
  cartKey: string;
  item: MenuItem;
  size?: PortionSize;
  addons: AddonOption[];
  unitPrice?: number;
  quantity: number;
}

interface OrderContextValue {
  items: CartItem[];
  totalCount: number;
  knownSubtotal: number;
  consultItemCount: number;
  isDrawerOpen: boolean;
  addItem: (item: MenuItem, size?: PortionSize, addons?: AddonOption[]) => void;
  updateQuantity: (cartKey: string, delta: number) => void;
  removeItem: (cartKey: string) => void;
  clearCart: () => void;
  openDrawer: () => void;
  closeDrawer: () => void;
  getItemTotalQty: (itemId: string) => number;
  getSimpleCartKey: (item: MenuItem, size?: PortionSize) => string;
}

const OrderContext = createContext<OrderContextValue | undefined>(undefined);

function buildCartKey(
  itemId: string,
  size?: PortionSize,
  addons: AddonOption[] = []
): string {
  const sizeKey = size ?? "_";
  const addonKey =
    addons.length > 0
      ? addons
          .map((a) => a.id)
          .sort()
          .join("+")
      : "_";
  return `${itemId}::${sizeKey}::${addonKey}`;
}

export function OrderProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const addItem = useCallback(
    (item: MenuItem, size?: PortionSize, addons: AddonOption[] = []) => {
      const resolvedSize = item.sizes ? size ?? item.sizes[0] : undefined;
      const unitPrice = resolveUnitPrice(item, resolvedSize);
      const cartKey = buildCartKey(item.id, resolvedSize, addons);

      setItems((prev) => {
        const existing = prev.find((entry) => entry.cartKey === cartKey);
        if (existing) {
          return prev.map((entry) =>
            entry.cartKey === cartKey
              ? { ...entry, quantity: entry.quantity + 1 }
              : entry
          );
        }
        return [
          ...prev,
          {
            cartKey,
            item,
            size: resolvedSize,
            addons,
            unitPrice,
            quantity: 1,
          },
        ];
      });
    },
    []
  );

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

  const getItemTotalQty = useCallback(
    (itemId: string) =>
      items
        .filter((entry) => entry.item.id === itemId)
        .reduce((sum, entry) => sum + entry.quantity, 0),
    [items]
  );

  const getSimpleCartKey = useCallback((item: MenuItem, size?: PortionSize) => {
    const resolvedSize = item.sizes ? size ?? item.sizes[0] : undefined;
    return buildCartKey(item.id, resolvedSize, []);
  }, []);

  const totalCount = useMemo(
    () => items.reduce((sum, entry) => sum + entry.quantity, 0),
    [items]
  );

  const { knownSubtotal, consultItemCount } = useMemo(
    () =>
      calculateOrderTotals(
        items.map((entry) => ({
          name: entry.item.name,
          size: entry.size,
          quantity: entry.quantity,
          unitPrice: entry.unitPrice,
          addons: entry.addons,
        }))
      ),
    [items]
  );

  const value = useMemo<OrderContextValue>(
    () => ({
      items,
      totalCount,
      knownSubtotal,
      consultItemCount,
      isDrawerOpen,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
      openDrawer,
      closeDrawer,
      getItemTotalQty,
      getSimpleCartKey,
    }),
    [
      items,
      totalCount,
      knownSubtotal,
      consultItemCount,
      isDrawerOpen,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
      openDrawer,
      closeDrawer,
      getItemTotalQty,
      getSimpleCartKey,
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
