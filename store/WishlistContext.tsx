import type { Product } from '@/constants/Products';
import React, { createContext, useContext, useState } from 'react';

type WishCtx = {
  items: Product[];
  has: (id: string) => boolean;
  toggle: (product: Product) => boolean;
  count: number;
};

const WishlistContext = createContext<WishCtx | null>(null);

export function WishlistProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<Product[]>([]);

  const has = (id: string) => items.some(p => p.id === id);

  const toggle = (product: Product): boolean => {
    if (has(product.id)) {
      setItems(p => p.filter(x => x.id !== product.id));
      return false;
    }
    setItems(p => [...p, product]);
    return true;
  };

  return (
    <WishlistContext.Provider value={{ items, has, toggle, count: items.length }}>
      {children}
    </WishlistContext.Provider>
  );
}

export const useWishlist = () => {
  const ctx = useContext(WishlistContext);
  if (!ctx) throw new Error('useWishlist must be inside WishlistProvider');
  return ctx;
};