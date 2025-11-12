'use client';

import { useTransactionDetail } from './transaction-detail-context';
import { formatCurrency, formatDate } from '@/lib/format';
import { localeForCurrency } from '@/lib/money';

export function TransactionDetailDrawer() {
  const { transaction, close } = useTransactionDetail();
  if (!transaction) return null;

  return (
    <div className="drawer-overlay" onClick={close}>
      <aside className="drawer" onClick={(event) => event.stopPropagation()}>
        <header className="drawer-header">
          <div>
            <p className="eyebrow">{transaction.merchant ?? transaction.categoryId}</p>
            <h2>{transaction.description}</h2>
            <p className="muted">{formatDate(transaction.occurredAt)}</p>
          </div>
          <button type="button" className="drawer-close" onClick={close}>
            ×
          </button>
        </header>
        <section className="drawer-section">
          <p className="muted">Amount</p>
          <h3 className={transaction.direction === 'inflow' ? 'positive' : 'negative'}>
            {transaction.direction === 'inflow' ? '+' : '-'}
            {formatCurrency(
              transaction.amount,
              transaction.currency,
              localeForCurrency(transaction.currency),
              { maximumFractionDigits: 2 },
            )}
          </h3>
        </section>
        <section className="drawer-section">
          <p className="muted">Account</p>
          <p className="title">{transaction.accountId}</p>
        </section>
        <section className="drawer-section">
          <p className="muted">Category</p>
          <p className="title">{transaction.categoryId}</p>
        </section>
      </aside>
    </div>
  );
}
