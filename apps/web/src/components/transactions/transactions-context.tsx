'use client';

import { createContext, useContext, useState } from 'react';

export type TransactionType = 'all' | 'inflow' | 'outflow' | 'transfer';

interface TransactionsFilters {
  type: TransactionType;
  accountId?: string;
  query?: string;
  period: '30d' | '90d' | 'ytd';
}

interface TransactionsContextState {
  filters: TransactionsFilters;
  setFilters: (update: Partial<TransactionsFilters>) => void;
  isOverlayOpen: boolean;
  setOverlayOpen: (value: boolean) => void;
}

const defaultFilters: TransactionsFilters = {
  type: 'all',
  period: '30d',
};

const TransactionsContext = createContext<TransactionsContextState | undefined>(undefined);

export function TransactionsProvider({ children }: { children: React.ReactNode }) {
  const [filters, setState] = useState<TransactionsFilters>(defaultFilters);
  const [isOverlayOpen, setOverlayOpen] = useState(false);

  const setFilters = (update: Partial<TransactionsFilters>) => {
    setState((prev) => ({ ...prev, ...update }));
  };

  return (
    <TransactionsContext.Provider value={{ filters, setFilters, isOverlayOpen, setOverlayOpen }}>
      {children}
    </TransactionsContext.Provider>
  );
}

export const useTransactionsFilters = () => {
  const ctx = useContext(TransactionsContext);
  if (!ctx) throw new Error('useTransactionsFilters must be used within TransactionsProvider');
  return ctx;
};
