'use client';

import type { Account } from '@unifi/types';
import { TransactionsFiltersForm } from './transactions-filters-form';
import type { TransactionType } from './transactions-context';

interface Props {
  accounts: Account[];
  filters: {
    type: TransactionType;
    accountId?: string;
    query?: string;
    period: '30d' | '90d' | 'ytd';
  };
  setFilters: (update: Partial<Props['filters']>) => void;
  onClose: () => void;
}

export function TransactionsFiltersOverlay({ accounts, filters, setFilters, onClose }: Props) {
  return (
    <div className="filter-overlay" onClick={onClose}>
      <div className="filter-overlay-panel" onClick={(event) => event.stopPropagation()}>
        <div className="filter-overlay-header">
          <h3>Filters</h3>
          <button type="button" className="drawer-close" onClick={onClose}>
            ×
          </button>
        </div>
        <TransactionsFiltersForm accounts={accounts} filters={filters} setFilters={setFilters} />
        <button type="button" className="primary-btn" onClick={onClose}>
          Apply filters
        </button>
      </div>
    </div>
  );
}
