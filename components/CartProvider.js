"use client";

import { createContext, useContext, useMemo, useState } from "react";
import { getProduct } from "@/lib/data";

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [lines, setLines] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const api = useMemo(() => {
    const count = lines.reduce((n, l) => n + l.qty, 0);
    const subtotal = lines.reduce((n, l) => {
      const p = getProduct(l.slug);
      return n + (p ? p.price * l.qty : 0);
    }, 0);
    return {
      lines,
      count,
      subtotal,
      cartOpen,
      searchOpen,
      accountOpen,
      menuOpen,
      setCartOpen,
      setSearchOpen,
      setAccountOpen,
      setMenuOpen,
      add(slug, qty = 1) {
        setLines((prev) => {
          const found = prev.find((l) => l.slug === slug);
          if (found) return prev.map((l) => (l.slug === slug ? { ...l, qty: l.qty + qty } : l));
          return [...prev, { slug, qty }];
        });
        setCartOpen(true);
        setMenuOpen(false);
      },
      setQty(slug, qty) {
        setLines((prev) => prev.flatMap((l) => (l.slug === slug ? (qty > 0 ? [{ ...l, qty }] : []) : [l])));
      },
      clear() {
        setLines([]);
      },
    };
  }, [lines, cartOpen, searchOpen, accountOpen, menuOpen]);

  return <CartContext.Provider value={api}>{children}</CartContext.Provider>;
}

export function useCart() {
  return useContext(CartContext);
}
