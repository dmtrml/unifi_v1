'use client';

import { formatCurrency } from '@/lib/format';

interface Props {
  income: number;
  expenses: number;
}

export function TransactionsSummary({ income, expenses }: Props) {
  return (
    <div className="transactions-summary compact">
      <div className="summary-card">
        <p className="eyebrow">Total income</p>
        <h3>{formatCurrency(income, 'USD')}</h3>
        <p className="muted">For selected period</p>
      </div>
      <div className="summary-card">
        <p className="eyebrow">Total spent</p>
        <h3 className="negative">{formatCurrency(expenses, 'USD')}</h3>
        <p className="muted">For selected period</p>
      </div>
    </div>
  );
}
