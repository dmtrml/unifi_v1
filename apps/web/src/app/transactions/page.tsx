import { TransactionsClient } from '@/components/transactions/transactions-client';
import { getAccounts, getCategories, getTransactions } from '@/lib/api';

export const metadata = {
  title: 'Transactions — UniFi',
};

export default async function TransactionsPage() {
  const transactions = await getTransactions();
  const accounts = await getAccounts();
  const categories = await getCategories();

  return (
    <section className="dashboard-main">
      <header className="panel-header" style={{ marginBottom: 0 }}>
        <div>
          <p className="eyebrow">Transactions</p>
          <h1>All activity</h1>
        </div>
        <span className="muted">{transactions.length} records</span>
      </header>
      <TransactionsClient
        transactions={transactions}
        accounts={accounts}
        categories={categories}
      />
    </section>
  );
}
