'use client';

import { useEffect, useState } from 'react';
import type { Transaction } from '@unifi/types';
import { useAccountDetail } from './account-detail-context';
import { formatCurrency, formatDate } from '@/lib/format';
import { localeForCurrency, toUsd } from '@/lib/money';
import { getTransactions } from '@/lib/api';

export function AccountDetailDrawer() {
  const { account, close } = useAccountDetail();
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!account) {
      setTransactions([]);
      return;
    }

    let mounted = true;

    const load = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await getTransactions({ accountId: account.id, limit: 5 });
        if (mounted) {
          setTransactions(data);
        }
      } catch {
        if (mounted) {
          setError('Failed to load activity');
        }
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    };

    void load();

    return () => {
      mounted = false;
    };
  }, [account]);

  if (!account) return null;

  const statusClass = (() => {
    const diffHours = (Date.now() - new Date(account.lastSyncedAt).getTime()) / (1000 * 60 * 60);
    if (diffHours <= 24) return 'status-dot status-ok';
    if (diffHours <= 72) return 'status-dot status-warn';
    return 'status-dot status-bad';
  })();

  return (
    <div className="drawer-overlay" onClick={close}>
      <aside className="drawer" onClick={(event) => event.stopPropagation()}>
        <header className="drawer-header">
          <div>
            <p className="eyebrow">{account.institutionName}</p>
            <h2>{account.name}</h2>
            <p className="muted">{account.kind}</p>
          </div>
          <button type="button" className="drawer-close" onClick={close} aria-label="Close">
            ×
          </button>
        </header>
        <section className="drawer-section">
          <p className="muted">Balance</p>
          <h3>
            {formatCurrency(
              account.balance,
              account.currency,
              localeForCurrency(account.currency),
              { maximumFractionDigits: 2 },
            )}
          </h3>
          <p className="muted">≈ {formatCurrency(toUsd(account.balance, account.currency), 'USD')}</p>
          {account.availableBalance != null && (
            <p className="muted">
              Available {formatCurrency(account.availableBalance, account.currency)}
            </p>
          )}
        </section>
        <section className="drawer-section drawer-status">
          <div className="sync-cell">
            <span className={statusClass} />
            <div>
              <p className="title">Synced {formatDate(account.lastSyncedAt)}</p>
              <p className="muted">Status based on last update</p>
            </div>
          </div>
          <div className="drawer-actions">
            <button type="button" className="outline-btn">Refresh</button>
            <button type="button" className="outline-btn">Hide</button>
          </div>
        </section>
        <section className="drawer-section">
          <div className="section-header">
            <p className="title">Recent activity</p>
            <button type="button" className="text-btn">View all</button>
          </div>
          {loading && <p className="muted">Loading…</p>}
          {error && <p className="muted">{error}</p>}
          {!loading && !error && (
            <ul className="drawer-transactions">
              {transactions.map((txn) => (
                <li key={txn.id}>
                  <div>
                    <p className="title">{txn.description}</p>
                    <p className="muted">{formatDate(txn.occurredAt)}</p>
                  </div>
                  <p className={txn.direction === 'inflow' ? 'positive' : 'negative'}>
                    {txn.direction === 'inflow' ? '+' : '-'}
                    {formatCurrency(txn.amount, txn.currency)}
                  </p>
                </li>
              ))}
              {!transactions.length && <p className="muted">No transactions yet.</p>}
            </ul>
          )}
        </section>
      </aside>
    </div>
  );
}
