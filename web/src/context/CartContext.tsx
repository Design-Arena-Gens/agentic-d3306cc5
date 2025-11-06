"use client";

import React, { createContext, useContext, useEffect, useMemo, useState } from "react";

export type CartItem = {
  productId: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
  selectedColor?: string;
  selectedSize?: string;
};

export type CartState = {
  items: CartItem[];
  addItem: (item: Omit<CartItem, "quantity">, quantity?: number) => void;
  removeItem: (productId: string, variantKey?: string) => void;
  updateQuantity: (productId: string, quantity: number, variantKey?: string) => void;
  clear: () => void;
  count: number;
  subtotal: number;
};

const CartContext = createContext<CartState | undefined>(undefined);

const STORAGE_KEY = "shop_cart_v1";

function variantKeyOf(item: Pick<CartItem, "productId" | "selectedColor" | "selectedSize">) {
  return `${item.productId}|${item.selectedColor ?? "-"}|${item.selectedSize ?? "-"}`;
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setItems(JSON.parse(raw));
    } catch {}
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {}
  }, [items]);

  const addItem: CartState["addItem"] = (item, quantity = 1) => {
    setItems((prev) => {
      const key = variantKeyOf(item);
      const idx = prev.findIndex((p) => variantKeyOf(p) === key);
      if (idx >= 0) {
        const updated = [...prev];
        updated[idx] = { ...updated[idx], quantity: updated[idx].quantity + quantity };
        return updated;
      }
      return [...prev, { ...item, quantity }];
    });
  };

  const removeItem: CartState["removeItem"] = (productId, variantKey) => {
    setItems((prev) => prev.filter((p) => (variantKey ? variantKeyOf(p) !== variantKey : p.productId !== productId)));
  };

  const updateQuantity: CartState["updateQuantity"] = (productId, quantity, variantKey) => {
    setItems((prev) => {
      const updated = prev.map((p) => {
        const match = variantKey ? variantKeyOf(p) === variantKey : p.productId === productId;
        return match ? { ...p, quantity: Math.max(1, quantity) } : p;
      });
      return updated;
    });
  };

  const clear = () => setItems([]);

  const count = useMemo(() => items.reduce((sum, i) => sum + i.quantity, 0), [items]);
  const subtotal = useMemo(() => items.reduce((sum, i) => sum + i.price * i.quantity, 0), [items]);

  const value = useMemo<CartState>(() => ({ items, addItem, removeItem, updateQuantity, clear, count, subtotal }), [items, count, subtotal]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
