import React, { createContext, useContext, useState } from 'react';

export type Address = {
  id: string; type: 'home' | 'work' | 'other';
  label: string; street: string; city: string;
  country: string; phone?: string; isDefault: boolean;
};

type AddressCtx = {
  addresses: Address[];
  defaultAddress: Address | null;
  addAddress:    (a: Omit<Address, 'id'>) => void;
  updateAddress: (id: string, data: Partial<Address>) => void;
  deleteAddress: (id: string) => void;
  setDefault:    (id: string) => void;
};

const Ctx = createContext<AddressCtx | null>(null);

const INIT: Address[] = [
  { id: '1', type: 'home', label: 'Maison', street: '123 Rue Principale', city: 'Douala', country: 'Cameroun', isDefault: true },
  { id: '2', type: 'work', label: 'Bureau', street: 'ENSPD Campus',       city: 'Douala', country: 'Cameroun', isDefault: false },
];

export function AddressProvider({ children }: { children: React.ReactNode }) {
  const [addresses, setAddresses] = useState<Address[]>(INIT);
  const defaultAddress = addresses.find((a) => a.isDefault) ?? null;

  const addAddress = (a: Omit<Address, 'id'>) =>
    setAddresses((p) => [...p, { ...a, id: Date.now().toString() }]);

  const updateAddress = (id: string, data: Partial<Address>) =>
    setAddresses((p) => p.map((x) => (x.id === id ? { ...x, ...data } : x)));

  const deleteAddress = (id: string) =>
    setAddresses((p) => p.filter((x) => x.id !== id));

  const setDefault = (id: string) =>
    setAddresses((p) => p.map((x) => ({ ...x, isDefault: x.id === id })));

  return (
    <Ctx.Provider value={{ addresses, defaultAddress, addAddress, updateAddress, deleteAddress, setDefault }}>
      {children}
    </Ctx.Provider>
  );
}

export const useAddress = () => {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useAddress must be inside AddressProvider');
  return ctx;
};