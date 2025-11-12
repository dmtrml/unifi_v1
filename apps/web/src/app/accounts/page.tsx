import { AccountsSummary } from '@/components/accounts/accounts-summary';
import { AccountsView } from '@/components/accounts/accounts-view';
import { getAccounts } from '@/lib/api';

export const metadata = {
  title: 'Accounts — UniFi',
};

export default async function AccountsPage() {
  const accounts = await getAccounts();

  return (
    <section className="dashboard-main">
      <AccountsSummary accounts={accounts} />
      <header className="panel-header" style={{ marginBottom: 0 }}>
        <div>
          <p className="eyebrow">Accounts</p>
          <h1>Linked balances</h1>
        </div>
        <span className="muted">{accounts.length} sources</span>
      </header>
      <AccountsView accounts={accounts} />
    </section>
  );
}
