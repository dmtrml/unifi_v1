'use client';

import type { Account } from '@unifi/types';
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
}

export function TransactionsFiltersForm({ accounts, filters, setFilters }: Props) {
  return (
    <>
      <div className="filter-row">
        <div>
          <p className="eyebrow">Period</p>
          <div className="chip-group">
            {[
              { label: '30d', value: '30d' },
              { label: '90d', value: '90d' },
              { label: 'YTD', value: 'ytd' },
            ].map((option) => (
              <button
                key={option.value}
                type="button"
                className={`chip ${filters.period === option.value ? 'chip-active' : ''}`}
                onClick={() => setFilters({ period: option.value as typeof filters.period })}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
        <div>
          <p className="eyebrow">Type</p>
          <div className="chip-group">
            {[
              { label: 'All', value: 'all' },
              { label: 'Expenses', value: 'outflow' },
              { label: 'Income', value: 'inflow' },
              { label: 'Transfers', value: 'transfer' },
            ].map((option) => (
              <button
                key={option.value}
                type="button"
                className={`chip ${filters.type === option.value ? 'chip-active' : ''}`}
                onClick={() => setFilters({ type: option.value as typeof filters.type })}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className="filter-row">
        <div className="filter-control">
          <label className="eyebrow" htmlFor="account-filter">
            Account
          </label>
          <select
            id="account-filter"
            value={filters.accountId ?? ''}
            onChange={(event) => setFilters({ accountId: event.target.value || undefined })}
          >
            <option value="">All accounts</option>
            {accounts.map((account) => (
              <option key={account.id} value={account.id}>
                {account.name}
              </option>
            ))}
          </select>
        </div>
        <div className="filter-control">
          <label className="eyebrow" htmlFor="search-filter">
            Search
          </label>
          <input
            id="search-filter"
            type="search"
            placeholder="Search description or merchant"
            value={filters.query ?? ''}
            onChange={(event) => setFilters({ query: event.target.value })}
          />
        </div>
      </div>
    </>
  );
}
