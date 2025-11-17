import React, { createContext, useContext, useMemo } from 'react';
import type { CartItem, Product } from '../types';
import { useLocalStorage } from '../hooks/useLocalStorage';

type CartContextType = {
  cart: CartItem[];
  addToCart: (product: Product, qty?: number) => void;
  changeQty: (productId: number, qty: number) => void;
  removeFromCart: (productId: number) => void;
  clearCart: () => void;
  applyDiscountToItem: (productId: number, discount: number) => void; // fixed amount
  subtotal: number;
  tax: number;
  total: number;
};

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useLocalStorage<CartItem[]>('cart', []);

  function addToCart(product: Product, qty = 1) {
    setCart(prev => {
      const found = prev.find(i => i.product.id === product.id);
      if (found) {
        return prev.map(i => i.product.id === product.id ? { ...i, quantity: i.quantity + qty } : i);
      }
      return [...prev, { product, quantity: qty }];
    });
  }

  function changeQty(productId: number, qty: number) {
    setCart(prev => prev.map(i => i.product.id === productId ? { ...i, quantity: Math.max(0, qty) } : i).filter(i => i.quantity > 0));
  }

  function removeFromCart(productId: number) { setCart(prev => prev.filter(i => i.product.id !== productId)); }

  function clearCart() { setCart([]); }

  function applyDiscountToItem(productId: number, discount: number) {
    setCart(prev => prev.map(i => i.product.id === productId ? { ...i, discount } : i));
  }

  const subtotal = useMemo(() => cart.reduce((s, i) => s + i.product.price * i.quantity - (i.discount ?? 0) * i.quantity, 0), [cart]);
  const tax = useMemo(() => Math.round(subtotal * 0.16), [subtotal]); // example 16%
  const total = subtotal + tax;

  return (
    <CartContext.Provider value={{ cart, addToCart, changeQty, removeFromCart, clearCart, applyDiscountToItem, subtotal, tax, total }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be inside CartProvider');
  return ctx;
}