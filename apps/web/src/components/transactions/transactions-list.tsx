'use client';

import type { Account, Category, Transaction } from '@unifi/types';
import { useTransactionDetail } from './transaction-detail-context';
import { formatCurrency, formatDate } from '@/lib/format';
import { localeForCurrency } from '@/lib/money';

interface Props {
  transactions: Transaction[];
  categories: Category[];
  accounts: Account[];
}

const categoryIcon = (categoryId: string | undefined, categories: Category[]) => {
  const category = categories.find((cat) => cat.id === categoryId);
  return category?.icon ?? '•';
};

export function TransactionsList({ transactions, categories, accounts }: Props) {
  const { open } = useTransactionDetail();
  const accountsById = Object.fromEntries(accounts.map((account) => [account.id, account.name]));
  const categoryById = Object.fromEntries(categories.map((category) => [category.id, category.name]));

  const grouped = transactions.reduce<Record<string, Transaction[]>>((acc, txn) => {
    const date = txn.occurredAt.slice(0, 10);
    if (!acc[date]) acc[date] = [];
    acc[date].push(txn);
    return acc;
  }, {});

  const sortedDates = Object.keys(grouped).sort((a, b) => (a < b ? 1 : -1));

  return (
    <div className="transactions-groups">
      {sortedDates.map((date) => {
        const dayTransactions = grouped[date];
        const daySpend = dayTransactions
          .filter((txn) => txn.direction === 'outflow')
          .reduce((sum, txn) => sum + txn.amount, 0);

        return (
          <div key={date} className="transactions-day">
            <div className="transactions-day-header">
              <p className="title">{formatDate(date)}</p>
              <p className="muted">-{formatCurrency(daySpend, 'USD')}</p>
            </div>
            <div className="transactions-day-body">
              {dayTransactions.map((txn) => (
                <button
                  key={txn.id}
                  className="transaction-row"
                  type="button"
                  onClick={() => open(txn)}
                >
                  <div className="transaction-category">
                    <span className="category-icon">{categoryIcon(txn.categoryId, categories)}</span>
                  </div>
                  <div className="transaction-account">
                    <p className="title">{accountsById[txn.accountId]}</p>
                    <p className="muted">{txn.merchant ?? txn.description}</p>
                  </div>
                  <div className="transaction-description">
                    <p className="title">{txn.description}</p>
                    <p className="muted">{categoryById[txn.categoryId ?? ''] ?? 'Uncategorized'}</p>
                  </div>
                  <div className={`transaction-amount ${txn.direction === 'inflow' ? 'positive' : 'negative'}`}>
                    {txn.direction === 'inflow' ? '+' : '-'}
                    {formatCurrency(
                      txn.amount,
                      txn.currency,
                      localeForCurrency(txn.currency),
                      { maximumFractionDigits: 2 },
                    )}
                  </div>
                </button>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
