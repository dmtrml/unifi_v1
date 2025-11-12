import { CategoryDistributionChart } from '@/components/charts/category-distribution-chart';
import { BalanceTrendChart } from '@/components/charts/balance-trend-chart';
import { CashFlowChart } from '@/components/charts/cash-flow-chart';
import { getAccounts, getCategories, getDashboard, getTransactions } from '@/lib/api';
import { formatCurrency, formatDate } from '@/lib/format';

const localeForCurrency = (currency: string) => (currency === 'ARS' ? 'es-AR' : 'en-US');

export default async function DashboardPage() {
  const [accounts, categories, transactions, dashboard] = await Promise.all([
    getAccounts(),
    getCategories(),
    getTransactions({ limit: 6 }),
    getDashboard(),
  ]);

  const overview = dashboard.overview;
  const budgets = dashboard.budgets[0];
  const categoryLabels = Object.fromEntries(categories.map((cat) => [cat.id, cat.name]));
  const lastSyncedTimestamp = Math.max(
    ...accounts.map((account) => new Date(account.lastSyncedAt).getTime()),
  );
  const hasSynced = Number.isFinite(lastSyncedTimestamp);
  const lastSyncedLabel = hasSynced
    ? new Intl.DateTimeFormat('en-US', {
        dateStyle: 'medium',
        timeStyle: 'short',
      }).format(new Date(lastSyncedTimestamp))
    : '—';

  return (
    <div className="dashboard-shell">
      <header className="hero">
        <p className="eyebrow">UniFi overview</p>
        <h1>{formatCurrency(overview.netWorth, overview.currency)}</h1>
        <p className="muted">Net worth • Synced {lastSyncedLabel}</p>
      </header>

      <main className="dashboard-main">
        <section className="panel">
          <div className="panel-header">
            <div>
              <p className="eyebrow">Linked accounts</p>
              <h2>Balances</h2>
            </div>
            <span className="muted">{accounts.length} sources</span>
          </div>
          <div className="accounts-list">
            {accounts.map((account) => (
              <div key={account.id} className="account-row">
                <div>
                  <p className="title">{account.name}</p>
                  <p className="muted">{account.institutionName}</p>
                </div>
                <div className="account-balance">
                  <strong>
                    {formatCurrency(
                      account.balance,
                      account.currency,
                      localeForCurrency(account.currency),
                      { maximumFractionDigits: 2 },
                    )}
                  </strong>
                  <span className="muted">{formatDate(account.lastSyncedAt)}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="charts-grid">
          <div className="panel">
            <div className="panel-header">
              <h3>Cash flow</h3>
              <span className="muted">Last 6 months</span>
            </div>
            <CashFlowChart data={overview.cashFlow} />
          </div>
          <div className="panel">
            <div className="panel-header">
              <h3>Balance trend</h3>
            </div>
            <BalanceTrendChart data={overview.balanceTrend} />
          </div>
          <div className="panel">
            <div className="panel-header">
              <h3>Categories</h3>
              <span className="muted">Share of expenses</span>
            </div>
            <CategoryDistributionChart
              data={overview.categoryDistribution}
              labels={categoryLabels}
            />
          </div>
        </section>

        <section className="panel">
          <div className="panel-header">
            <h2>Recent transactions</h2>
            <span className="muted">Latest 6</span>
          </div>
          <table className="transactions-table">
            <thead>
              <tr>
                <th>Description</th>
                <th>Posted</th>
                <th>Amount</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((txn) => (
                <tr key={txn.id}>
                  <td>
                    <p>{txn.description}</p>
                    <span className="muted">{categoryLabels[txn.categoryId] ?? 'Uncategorized'}</span>
                  </td>
                  <td>{formatDate(txn.occurredAt)}</td>
                  <td className={txn.direction === 'inflow' ? 'positive' : 'negative'}>
                    {txn.direction === 'inflow' ? '+' : '-'}
                    {formatCurrency(
                      txn.amount,
                      txn.currency,
                      localeForCurrency(txn.currency),
                      { maximumFractionDigits: 2 },
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section className="panel">
          <div className="panel-header">
            <h2>Budgets</h2>
            <span className="muted">{budgets?.month ?? 'No budget'}</span>
          </div>
          <div className="budget-list">
            {budgets?.allocations?.length ? (
              budgets.allocations.map((allocation) => {
                const progress = Math.min(100, (allocation.spent / allocation.limit) * 100);
                return (
                  <div key={allocation.categoryId} className="budget-row">
                    <div className="budget-meta">
                      <p className="title">
                        {categoryLabels[allocation.categoryId] ?? 'Uncategorized'}
                      </p>
                      <span className="muted">
                        {formatCurrency(
                          allocation.spent,
                          allocation.currency,
                          localeForCurrency(allocation.currency),
                          { maximumFractionDigits: 0 },
                        )}
                        /
                        {formatCurrency(
                          allocation.limit,
                          allocation.currency,
                          localeForCurrency(allocation.currency),
                          { maximumFractionDigits: 0 },
                        )}
                      </span>
                    </div>
                    <div className="progress">
                      <div className="progress-bar" style={{ width: `${progress}%` }} />
                    </div>
                  </div>
                );
              })
            ) : (
              <p className="muted">Set up your first envelope.</p>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}
