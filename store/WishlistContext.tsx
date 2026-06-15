import type { Product } from '@/constants/Products';
import React, { createContext, useContext, useState } from 'react';

type WishCtx = {
  items: Product[];
  has: (id: string) => boolean;
  toggle: (product: Product) => boolean; // retourne true si ajouté
};

const WishlistContext = createContext<WishCtx | null>(null);

export function WishlistProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<Product[]>([]);

  const has = (id: string) => items.some(p => p.id === id);

  const toggle = (product: Product): boolean => {
    if (has(product.id)) {
      setItems(p => p.filter(x => x.id !== product.id));
      return false; // retiré
    } else {
      setItems(p => [...p, product]);
      return true; // ajouté
    }
  };

  return (
    <WishlistContext.Provider value={{ items, has, toggle }}>
      {children}
    </WishlistContext.Provider>
  );
}

export const useWishlist = () => {
  const ctx = useContext(WishlistContext);
  if (!ctx) throw new Error('useWishlist doit être dans WishlistProvider');
  return ctx;
};