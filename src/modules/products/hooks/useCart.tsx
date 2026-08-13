'use client';
import { createContext, useContext, useMemo, useState } from 'react';
import type { CartItem, Product } from '../models/product.model';

type CartContextValue = { items: CartItem[]; count: number; total: number; add: (product: Product) => void; changeQuantity: (id: number, amount: number) => void; remove: (id: number) => void; };
const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const changeQuantity = (id: number, amount: number) => setItems(current => {
    const item = current.find(product => product.id === id);
    if (!item) return current;
    return item.quantity + amount <= 0 ? current.filter(product => product.id !== id) : current.map(product => product.id === id ? { ...product, quantity: product.quantity + amount } : product);
  });
  const add = (product: Product) => setItems(current => {
    const item = current.find(entry => entry.id === product.id);
    return item ? current.map(entry => entry.id === product.id ? { ...entry, quantity: entry.quantity + 1 } : entry) : [...current, { ...product, quantity: 1 }];
  });
  const value = useMemo(() => ({ items, add, changeQuantity, remove: (id: number) => setItems(current => current.filter(item => item.id !== id)), count: items.reduce((sum, item) => sum + item.quantity, 0), total: items.reduce((sum, item) => sum + item.price * item.quantity, 0) }), [items]);
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
export function useCart() { const context = useContext(CartContext); if (!context) throw new Error('useCart debe usarse dentro de CartProvider'); return context; }
