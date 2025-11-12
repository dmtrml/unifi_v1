import type { Account } from '@unifi/types';
import { useMemo, useState } from 'react';
import { formatCurrency, formatDate } from '@/lib/format';
import { localeForCurrency, toUsd } from '@/lib/money';

const TYPE_BADGE: Record<Account['kind'], string> = {
  checking: 'badge badge-blue',
  savings: 'badge badge-teal',
  credit: 'badge badge-rose',
  cash: 'badge badge-emerald',
  investment: 'badge badge-amber',
  wallet: 'badge badge-violet',
};

const syncStatus = (isoDate: string) => {
  const diffHours = (Date.now() - new Date(isoDate).getTime()) / (1000 * 60 * 60);
  if (diffHours <= 24) return { label: 'Fresh', className: 'status-dot status-ok' };
  if (diffHours <= 72) return { label: 'Stale', className: 'status-dot status-warn' };
  return { label: 'Needs sync', className: 'status-dot status-bad' };
};

const institutionAvatar = (name: string) => {
  const letters = name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
  return letters || 'UN';
};

interface AccountsGroupsProps {
  accounts: Account[];
  onSelect?: (account: Account) => void;
}

export function AccountsGroups({ accounts, onSelect }: AccountsGroupsProps) {
  const groups = useMemo(() => {
    const map = new Map<string, Account[]>();
    accounts.forEach((account) => {
      const key = account.institutionName;
      const list = map.get(key) ?? [];
      list.push(account);
      map.set(key, list);
    });
    return Array.from(map.entries()).map(([institution, list]) => ({
      institution,
      totalUsd: list.reduce((sum, account) => sum + toUsd(account.balance, account.currency), 0),
      accounts: list,
    }));
  }, [accounts]);

  const [openGroup, setOpenGroup] = useState<string | null>(null);

  if (!groups.length) {
    return <p className="muted">No accounts yet.</p>;
  }

  return (
    <div className="accounts-groups">
      {groups.map((group) => {
        const isOpen = openGroup === group.institution;
        return (
          <div key={group.institution} className="group-card">
            <button
              type="button"
              className="group-header"
              onClick={() => setOpenGroup(isOpen ? null : group.institution)}
              aria-expanded={isOpen}
            >
              <div>
                <p className="title">{group.institution}</p>
                <p className="muted">{group.accounts.length} accounts</p>
              </div>
              <div className="group-summary">
                <p className="title">{formatCurrency(group.totalUsd, 'USD')}</p>
                <span className={`chevron ${isOpen ? 'chevron-open' : ''}`} />
              </div>
            </button>
            {isOpen && (
              <div className="group-body">
                {group.accounts.map((account) => {
                  const status = syncStatus(account.lastSyncedAt);
                  return (
                    <div
                      key={account.id}
                      className="group-account"
                      onClick={() => onSelect?.(account)}
                    >
                      <div className="account-cell">
                        <span className="avatar">{institutionAvatar(account.institutionName)}</span>
                        <div>
                          <p className="title">{account.name}</p>
                          <p className="muted">{account.kind}</p>
                        </div>
                      </div>
                      <span className={TYPE_BADGE[account.kind]}>{account.kind}</span>
                      <div>
                        <p className="title">
                          {formatCurrency(
                            account.balance,
                            account.currency,
                            localeForCurrency(account.currency),
                            { maximumFractionDigits: 2 },
                          )}
                        </p>
                        <p className="muted">≈ {formatCurrency(toUsd(account.balance, account.currency), 'USD')}</p>
                      </div>
                      <div className="sync-cell">
                        <span className={status.className} />
                        <p className="muted">{formatDate(account.lastSyncedAt)}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
