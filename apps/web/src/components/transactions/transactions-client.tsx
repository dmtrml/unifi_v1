'use client';

import type { Account, Category, Transaction } from '@unifi/types';
import { useEffect, useMemo } from 'react';
import { TransactionsProvider, useTransactionsFilters } from './transactions-context';
import { TransactionsFiltersOverlay } from './transactions-filters-overlay';
import { TransactionsSummary } from './transactions-summary';
import { TransactionsList } from './transactions-list';
import { usePageHeaderActions } from '../layout/page-header-actions-context';
import { toUsd } from '@/lib/money';

interface TransactionsClientProps {
  transactions: Transaction[];
  accounts: Account[];
  categories: Category[];
}

export function TransactionsClient(props: TransactionsClientProps) {
  return (
    <TransactionsProvider>
      <TransactionsContent {...props} />
    </TransactionsProvider>
  );
}

function TransactionsContent({ transactions, accounts, categories }: TransactionsClientProps) {
  const { filters, setFilters, isOverlayOpen, setOverlayOpen } = useTransactionsFilters();
  const { setTitle, setActions } = usePageHeaderActions();

  useEffect(() => {
    setTitle(null);
    setActions(
      <div className="header-actions">
        <button type="button" className="icon-btn" onClick={() => setOverlayOpen(true)} aria-label="Open filters">
          <span className="icon">⚙️</span>
        </button>
        <button type="button" className="icon-btn primary-icon-btn" onClick={() => alert('Add transaction coming soon')} aria-label="Add transaction">
          <span className="icon">+</span>
        </button>
      </div>,
    );
    return () => {
      setTitle(null);
      setActions(null);
      setOverlayOpen(false);
    };
  }, [setTitle, setActions, setOverlayOpen]);

  const filtered = useMemo(() => {
    return transactions.filter((txn) => {
      if (filters.type !== 'all') {
        if (filters.type === 'transfer') {
          if (txn.categoryId && !categories.find((category) => category.id === txn.categoryId && category.type === 'transfer')) {
            return false;
          }
        } else if (txn.direction !== filters.type) {
          return false;
        }
      }
      if (filters.accountId && txn.accountId !== filters.accountId) {
        return false;
      }
      if (filters.query) {
        const query = filters.query.toLowerCase();
        const text = `${txn.description} ${txn.merchant ?? ''}`.toLowerCase();
        if (!text.includes(query)) {
          return false;
        }
      }
      if (filters.period === '30d') {
        const cutoff = Date.now() - 30 * 24 * 60 * 60 * 1000;
        if (new Date(txn.occurredAt).getTime() < cutoff) return false;
      }
      if (filters.period === '90d') {
        const cutoff = Date.now() - 90 * 24 * 60 * 60 * 1000;
        if (new Date(txn.occurredAt).getTime() < cutoff) return false;
      }
      return true;
    });
  }, [transactions, filters, categories]);

  const totals = filtered.reduce(
    (acc, txn) => {
      const usd = toUsd(txn.amount, txn.currency);
      if (txn.direction === 'inflow') acc.income += usd;
      if (txn.direction === 'outflow') acc.expenses += usd;
      return acc;
    },
    { income: 0, expenses: 0 },
  );

  return (
    <>
      <div className="transactions-view">
        <TransactionsSummary income={totals.income} expenses={totals.expenses} />
        <div className="panel transactions-panel">
          <TransactionsList
            transactions={filtered}
            categories={categories}
            accounts={accounts}
          />
        </div>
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
