import type { Account } from '@unifi/types';
import { formatCurrency, formatDate } from '@/lib/format';
import { toUsd } from '@/lib/money';

interface SummaryCard {
  id: string;
  label: string;
  description: string;
  totalUsd: number;
}

const groupDefinitions: Array<{
  id: string;
  label: string;
  description: string;
  predicate: (account: Account) => boolean;
}> = [
  {
    id: 'cash',
    label: 'Cash & Wallets',
    description: 'Liquid accounts',
    predicate: (account) => account.kind === 'cash' || account.kind === 'wallet',
  },
  {
    id: 'checking',
    label: 'Checking & Savings',
    description: 'Operating balances',
    predicate: (account) => account.kind === 'checking' || account.kind === 'savings',
  },
  {
    id: 'credit',
    label: 'Credit',
    description: 'Cards & credit lines',
    predicate: (account) => account.kind === 'credit',
  },
];

const formatRelativeSync = (accounts: Account[]) => {
  if (!accounts.length) return 'No accounts';
  const lastSyncedTimestamp = Math.max(
    ...accounts.map((account) => new Date(account.lastSyncedAt).getTime()),
  );
  if (!Number.isFinite(lastSyncedTimestamp)) return 'Sync unknown';
  return `Synced ${formatDate(new Date(lastSyncedTimestamp).toISOString())}`;
};

export function AccountsSummary({ accounts }: { accounts: Account[] }) {
  const netWorthUsd = accounts.reduce(
    (sum, account) => sum + toUsd(account.balance, account.currency),
    0,
  );

  const cards: SummaryCard[] = groupDefinitions.map((group) => {
    const total = accounts
      .filter(group.predicate)
      .reduce((sum, account) => sum + toUsd(account.balance, account.currency), 0);

    return {
      id: group.id,
      label: group.label,
      description: group.description,
      totalUsd: total,
    };
  });

  return (
    <div className="accounts-summary">
      <div className="summary-card summary-card--wide summary-card--primary">
        <p className="eyebrow">Net worth</p>
        <h2>{formatCurrency(netWorthUsd, 'USD')}</h2>
        <p className="muted">{formatRelativeSync(accounts)} · {accounts.length} accounts</p>
      </div>
      {cards.map((card) => (
        <div key={card.id} className="summary-card">
          <p className="eyebrow">{card.label}</p>
          <h3>{formatCurrency(card.totalUsd, 'USD')}</h3>
          <p className="muted">{card.description}</p>
        </div>
      ))}
    </div>
  );
}
