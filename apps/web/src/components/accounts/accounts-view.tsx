'use client';

import type { Account } from '@unifi/types';
import { useMemo, useState } from 'react';
import { AccountsGroups } from './accounts-groups';
import { AccountsTable } from './accounts-table';
import { AccountsViewToggle } from './accounts-view-toggle';
import { toUsd } from '@/lib/money';
import { useAccountDetail } from './account-detail-context';

type ViewMode = 'groups' | 'table';
type SortKey = 'name' | 'balance';
type SortDirection = 'asc' | 'desc';

export function AccountsView({ accounts }: { accounts: Account[] }) {
  const [view, setView] = useState<ViewMode>('groups');
  const [sortKey, setSortKey] = useState<SortKey>('name');
  const [direction, setDirection] = useState<SortDirection>('asc');
  const { openAccount } = useAccountDetail();

  const sortedAccounts = useMemo(() => {
    return [...accounts].sort((a, b) => {
      if (sortKey === 'name') {
        return direction === 'asc'
          ? a.name.localeCompare(b.name)
          : b.name.localeCompare(a.name);
      }
      const diff = toUsd(b.balance, b.currency) - toUsd(a.balance, a.currency);
      return direction === 'asc' ? diff : -diff;
    });
  }, [accounts, sortKey, direction]);

  const handleSortChange = (key: SortKey) => {
    if (key === sortKey) {
      setDirection((prev) => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortKey(key);
      setDirection('asc');
    }
  };

  return (
    <div className="accounts-view">
      <div className="accounts-view-toolbar">
        <AccountsViewToggle value={view} onChange={setView} />
        <div className="sort-controls">
          <button
            type="button"
            className="sort-button"
            onClick={() => handleSortChange('name')}
          >
            Name {sortKey === 'name' ? (direction === 'asc' ? '↑' : '↓') : ''}
          </button>
          <button
            type="button"
            className="sort-button"
            onClick={() => handleSortChange('balance')}
          >
            Balance {sortKey === 'balance' ? (direction === 'asc' ? '↑' : '↓') : ''}
          </button>
        </div>
      </div>
      <div className="panel" style={{ marginTop: '1rem' }}>
        {view === 'groups' ? (
          <AccountsGroups accounts={sortedAccounts} onSelect={openAccount} />
        ) : (
          <AccountsTable accounts={sortedAccounts} onSelect={openAccount} />
        )}
      </div>
    </div>
  );
}
