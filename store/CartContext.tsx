import React, { createContext, useContext, useState } from 'react';

export type CartItem = {
  id: string;
  productId: string;
  name: string;
  img: string;
  price: number;
  size: string;
  color: string;
  qty: number;
};

type CartCtx = {
  items: CartItem[];
  total: number;
  itemCount: number;
  addItem: (item: Omit<CartItem, 'id'>) => void;
  removeItem: (id: string) => void;
  updateQty: (id: string, qty: number) => void;
  clearCart: () => void;
  isInCart: (productId: string) => boolean;
};

const CartContext = createContext<CartCtx | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);

  const addItem = (item: Omit<CartItem, 'id'>) => {
    const key = `${item.productId}-${item.color}-${item.size}`;
    setItems(prev => {
      const exists = prev.find(i => i.id === key);
      if (exists) {
        return prev.map(i =>
          i.id === key ? { ...i, qty: i.qty + item.qty } : i
        );
      }
      return [...prev, { ...item, id: key }];
    });
  };

  const removeItem = (id: string) =>
    setItems(p => p.filter(i => i.id !== id));

  const updateQty = (id: string, qty: number) => {
    if (qty < 1) { removeItem(id); return; }
    setItems(p => p.map(i => i.id === id ? { ...i, qty } : i));
  };

  const clearCart  = () => setItems([]);
  const isInCart   = (productId: string) => items.some(i => i.productId === productId);
  const total      = items.reduce((s, i) => s + i.price * i.qty, 0);
  const itemCount  = items.reduce((s, i) => s + i.qty, 0);

  return (
    <CartContext.Provider value={{
      items, total, itemCount,
      addItem, removeItem, updateQty, clearCart, isInCart,
    }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be inside CartProvider');
  return ctx;
};