import { useState, useCallback } from "react";

export function useCart() {
  const [cart, setCart] = useState([]);

  const addToCart = useCallback((jersey, size, qty = 1) => {
    setCart((prev) => {
      const idx = prev.findIndex((i) => i.id === jersey.id && i.size === size);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = { ...next[idx], qty: next[idx].qty + qty };
        return next;
      }
      return [...prev, { ...jersey, size, qty }];
    });
  }, []);

  const removeFromCart = useCallback((index) => {
    setCart((prev) => prev.filter((_, i) => i !== index));
  }, []);

  const updateQty = useCallback((index, qty) => {
    if (qty < 1) return;
    setCart((prev) => {
      const next = [...prev];
      next[index] = { ...next[index], qty };
      return next;
    });
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  const totalItems = cart.reduce((s, i) => s + i.qty, 0);
  const totalPrice = cart.reduce((s, i) => s + i.price * i.qty, 0);

  return { cart, addToCart, removeFromCart, updateQty, clearCart, totalItems, totalPrice };
}