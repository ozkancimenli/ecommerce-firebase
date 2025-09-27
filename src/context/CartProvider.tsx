import { useState, useMemo } from "react";
import type { CartItem, Product } from "../types";
import { CartContext } from "./CartContext";

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);

  const add = (p: Product, qty = 1) => {
    setItems((prev) => {
      const i = prev.findIndex((x) => x.product.id === p.id);
      if (i >= 0) {
        const copy = [...prev];
        copy[i] = { ...copy[i], qty: copy[i].qty + qty };
        return copy;
      }
      return [...prev, { product: p, qty }];
    });
  };

  const remove = (id: string) =>
    setItems((prev) => prev.filter((x) => x.product.id !== id));

  const clear = () => setItems([]);

  const total = useMemo(
    () => items.reduce((s, x) => s + x.product.price * x.qty, 0),
    [items]
  );

  return (
    <CartContext.Provider value={{ items, add, remove, clear, total }}>
      {children}
    </CartContext.Provider>
  );
}
