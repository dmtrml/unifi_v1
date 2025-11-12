'use client';

import type { Account } from '@unifi/types';
import { TransactionsFiltersForm } from './transactions-filters-form';
import { TransactionsFiltersOverlay } from './transactions-filters-overlay';
import { useTransactionsFilters } from './transactions-context';

interface Props {
  accounts: Account[];
}

export function TransactionsFilters({ accounts }: Props) {
  const { filters, setFilters, isOverlayOpen, setOverlayOpen } = useTransactionsFilters();

  return (
    <>
      <div className="transactions-filters" id="transactions-filters">
        <TransactionsFiltersForm accounts={accounts} filters={filters} setFilters={setFilters} />
      </div>
      {isOverlayOpen && (
        <TransactionsFiltersOverlay
          accounts={accounts}
          filters={filters}
          setFilters={setFilters}
          onClose={() => setOverlayOpen(false)}
        />
      )}
    </>
  );
}
