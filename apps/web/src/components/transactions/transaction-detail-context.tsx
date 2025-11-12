'use client';

import type { Transaction } from '@unifi/types';
import { createContext, useContext, useState } from 'react';

interface TransactionDetailState {
  transaction: Transaction | null;
  open: (transaction: Transaction) => void;
  close: () => void;
}

const TransactionDetailContext = createContext<TransactionDetailState | undefined>(undefined);

export function TransactionDetailProvider({ children }: { children: React.ReactNode }) {
  const [transaction, setTransaction] = useState<Transaction | null>(null);

  return (
    <TransactionDetailContext.Provider
      value={{
        transaction,
        open: setTransaction,
        close: () => setTransaction(null),
      }}
    >
      {children}
    </TransactionDetailContext.Provider>
  );
}

export const useTransactionDetail = () => {
  const ctx = useContext(TransactionDetailContext);
  if (!ctx) throw new Error('useTransactionDetail must be used within TransactionDetailProvider');
  return ctx;
};
