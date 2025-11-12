import type { Account } from '@unifi/types';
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

interface AccountsTableProps {
  accounts: Account[];
  onSelect?: (account: Account) => void;
}

export function AccountsTable({ accounts, onSelect }: AccountsTableProps) {
  const totalUsd = accounts.reduce(
    (sum, account) => sum + toUsd(account.balance, account.currency),
    0,
  );

  return (
    <div className="accounts-table-wrapper">
      <table className="accounts-table">
        <thead>
          <tr>
            <th>Account</th>
            <th>Type</th>
            <th>Currency / Balance</th>
            <th>Available</th>
            <th>Last sync</th>
          </tr>
        </thead>
        <tbody>
          {accounts.map((account) => {
            const status = syncStatus(account.lastSyncedAt);
            return (
              <tr
                key={account.id}
                className={onSelect ? 'clickable-row' : undefined}
                onClick={() => onSelect?.(account)}
              >
                <td>
                  <div className="account-cell">
                    <span className="avatar">{institutionAvatar(account.institutionName)}</span>
                    <div>
                      <p className="title">{account.name}</p>
                      <p className="muted">{account.institutionName}</p>
                    </div>
                  </div>
                </td>
                <td>
                  <span className={TYPE_BADGE[account.kind]}>{account.kind}</span>
                </td>
                <td>
                  <p className="title">
                    {formatCurrency(
                      account.balance,
                      account.currency,
                      localeForCurrency(account.currency),
                      { maximumFractionDigits: 2 },
                    )}
                  </p>
                  <p className="muted">≈ {formatCurrency(toUsd(account.balance, account.currency), 'USD')}</p>
                </td>
                <td>
                  {account.availableBalance != null ? (
                    <>
                      <p className="title">
                        {formatCurrency(
                          account.availableBalance,
                          account.currency,
                          localeForCurrency(account.currency),
                          { maximumFractionDigits: 2 },
                        )}
                      </p>
                      <p className="muted">
                        {account.balance
                          ? `${Math.round((account.availableBalance / account.balance) * 100)}% available`
                          : ''}
                      </p>
                    </>
                  ) : (
                    <p className="muted">—</p>
                  )}
                </td>
                <td>
                  <div className="sync-cell">
                    <span className={status.className} />
                    <div>
                      <p className="title">{status.label}</p>
                      <p className="muted">{formatDate(account.lastSyncedAt)}</p>
                    </div>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
        <tfoot>
          <tr>
            <td colSpan={2} className="muted">
              Total (in USD)
            </td>
            <td>
              <p className="title">{formatCurrency(totalUsd, 'USD')}</p>
            </td>
            <td colSpan={2} />
          </tr>
        </tfoot>
      </table>

      <div className="accounts-cards">
        {accounts.map((account) => {
          const status = syncStatus(account.lastSyncedAt);
          return (
            <div
              key={account.id}
              className="account-card"
              onClick={() => onSelect?.(account)}
            >
              <div className="account-card-header">
                <span className="avatar">{institutionAvatar(account.institutionName)}</span>
                <div>
                  <p className="title">{account.name}</p>
                  <p className="muted">{account.institutionName}</p>
                </div>
                <span className={TYPE_BADGE[account.kind]}>{account.kind}</span>
              </div>
              <div className="account-card-body">
                <p className="muted">Balance</p>
                <p className="title balance-large">
                  {formatCurrency(
                    account.balance,
                    account.currency,
                    localeForCurrency(account.currency),
                    { maximumFractionDigits: 2 },
                  )}
                </p>
                <p className="muted">≈ {formatCurrency(toUsd(account.balance, account.currency), 'USD')}</p>
              </div>
              <div className="account-card-body">
                <p className="muted">Available</p>
                <p className="title">
                  {account.availableBalance != null
                    ? formatCurrency(
                        account.availableBalance,
                        account.currency,
                        localeForCurrency(account.currency),
                        { maximumFractionDigits: 2 },
                      )
                    : '—'}
                </p>
              </div>
              <div className="account-card-footer">
                <span className={status.className} />
                <p className="muted">
                  {status.label} · {formatDate(account.lastSyncedAt)}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
