import React, { createContext, useContext, useState } from 'react';
import { IMAGES } from '@/constants/Images';

export type CartItem = {
  id: string; name: string; img: string;
  price: number; size: string; color: string; qty: number;
};

type CartCtx = {
  items: CartItem[]; total: number; itemCount: number;
  addItem: (item: CartItem) => void;
  removeItem: (id: string) => void;
  updateQty: (id: string, qty: number) => void;
  clearCart: () => void;
};

const CartContext = createContext<CartCtx | null>(null);

const DEMO: CartItem[] = [
  { id: '1', name: 'Summer Dress',   img: IMAGES.clothing, price: 32, size: 'M',        color: '#FF2D78', qty: 1 },
  { id: '2', name: 'Sunglasses Pro', img: IMAGES.product1, price: 17, size: 'One Size',  color: '#2C2C2E', qty: 2 },
  { id: '3', name: 'City Bag',       img: IMAGES.bags,     price: 55, size: 'Standard',  color: '#8E8E93', qty: 1 },
];

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(DEMO);

  const addItem = (item: CartItem) =>
    setItems(p => p.find(i => i.id === item.id)
      ? p.map(i => i.id === item.id ? { ...i, qty: i.qty + 1 } : i)
      : [...p, item]);

  const removeItem = (id: string) => setItems(p => p.filter(i => i.id !== id));

  const updateQty = (id: string, qty: number) => {
    if (qty < 1) { removeItem(id); return; }
    setItems(p => p.map(i => i.id === id ? { ...i, qty } : i));
  };

  const clearCart = () => setItems([]);
  const total     = items.reduce((s, i) => s + i.price * i.qty, 0);
  const itemCount = items.reduce((s, i) => s + i.qty, 0);

  return (
    <CartContext.Provider value={{ items, total, itemCount, addItem, removeItem, updateQty, clearCart }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart doit être dans CartProvider');
  return ctx;
};