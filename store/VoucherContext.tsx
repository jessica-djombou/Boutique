import React, { createContext, useContext, useState } from 'react';

export type Voucher = {
  code: string;
  discount: number;
  type: 'percent' | 'fixed';
  description: string;
  expires: string;
};

type VoucherCtx = {
  activeVoucher: Voucher | null;
  savedVouchers: Voucher[];
  applyVoucher:  (v: Voucher) => void;
  removeVoucher: () => void;
  saveVoucher:   (v: Voucher) => void;
  getDiscount:   (total: number) => number;
};

const Ctx = createContext<VoucherCtx | null>(null);

const DEFAULTS: Voucher[] = [
  { code: 'SUMMER20', discount: 20, type: 'percent', description: '20% sur les articles été',  expires: 'Jun 30' },
  { code: 'LOYAL10',  discount: 10, type: 'percent', description: '10% fidélité',               expires: 'Jul 30' },
  { code: 'NEWUSER5', discount: 5,  type: 'fixed',   description: '$5 sur premier achat',      expires: 'Dec 31' },
  { code: 'SHOPPE15', discount: 15, type: 'percent', description: '15% code exclusif',          expires: 'Aug 15' },
];

export function VoucherProvider({ children }: { children: React.ReactNode }) {
  const [activeVoucher, setActive] = useState<Voucher | null>(null);
  const [savedVouchers, setSaved]  = useState<Voucher[]>(DEFAULTS);

  const applyVoucher  = (v: Voucher) => setActive(v);
  const removeVoucher = () => setActive(null);
  const saveVoucher   = (v: Voucher) => {
    if (!savedVouchers.find((x) => x.code === v.code))
      setSaved((p) => [...p, v]);
  };
  const getDiscount = (total: number): number => {
    if (!activeVoucher) return 0;
    if (activeVoucher.type === 'percent')
      return +(total * activeVoucher.discount / 100).toFixed(2);
    return Math.min(activeVoucher.discount, total);
  };

  return (
    <Ctx.Provider value={{ activeVoucher, savedVouchers, applyVoucher, removeVoucher, saveVoucher, getDiscount }}>
      {children}
    </Ctx.Provider>
  );
}

export const useVoucher = () => {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useVoucher must be inside VoucherProvider');
  return ctx;
};