import {
  Account,
  BalanceTrendPoint,
  BudgetAllocation,
  BudgetSummary,
  CashFlowPoint,
  Category,
  CategoryDistributionPoint,
  DashboardOverview,
  Transaction,
} from '@unifi/types';

const fxRates: Record<string, number> = {
  USD: 1,
  ARS: 0.0011,
  BRL: 0.18,
};

const toUsd = (amount: number, currency: string) =>
  amount * (fxRates[currency] ?? 1);

const now = new Date();
const iso = (offsetDays: number) => {
  const d = new Date(now);
  d.setDate(now.getDate() - offsetDays);
  return d.toISOString();
};

export const categories: Category[] = [
  { id: 'cat_income_salary', name: 'Salary', type: 'income', icon: '💼' },
  { id: 'cat_income_refund', name: 'Refunds', type: 'income', icon: '↩️' },
  {
    id: 'cat_expense_groceries',
    name: 'Groceries',
    type: 'expense',
    icon: '🛒',
  },
  { id: 'cat_expense_dining', name: 'Dining Out', type: 'expense', icon: '🍽️' },
  {
    id: 'cat_expense_transport',
    name: 'Transport',
    type: 'expense',
    icon: '🚗',
  },
  { id: 'cat_expense_housing', name: 'Housing', type: 'expense', icon: '🏠' },
  {
    id: 'cat_expense_fun',
    name: 'Fun & Streaming',
    type: 'expense',
    icon: '🎧',
  },
  { id: 'cat_transfer', name: 'Transfers', type: 'transfer', icon: '🔁' },
];

export const accounts: Account[] = [
  {
    id: 'acc_mercado_wallet',
    name: 'Mercado Pago Wallet',
    kind: 'wallet',
    institutionId: 'mercado-pago',
    institutionName: 'Mercado Pago',
    currency: 'ARS',
    balance: 158320.45,
    availableBalance: 152000.12,
    lastSyncedAt: iso(0),
  },
  {
    id: 'acc_tbank_checking',
    name: 'T-Bank Checking',
    kind: 'checking',
    institutionId: 't-bank',
    institutionName: 'T-Bank',
    currency: 'USD',
    balance: 8420.65,
    availableBalance: 8200.12,
    lastSyncedAt: iso(1),
  },
  {
    id: 'acc_tbank_card',
    name: 'T-Bank Credit',
    kind: 'credit',
    institutionId: 't-bank',
    institutionName: 'T-Bank',
    currency: 'USD',
    balance: -640.13,
    lastSyncedAt: iso(1),
  },
  {
    id: 'acc_manual_cash',
    name: 'Cash Stash',
    kind: 'cash',
    institutionId: 'manual',
    institutionName: 'Manual',
    currency: 'USD',
    balance: 320.0,
    lastSyncedAt: iso(3),
  },
];

export const transactions: Transaction[] = [
  {
    id: 'txn_001',
    accountId: 'acc_tbank_checking',
    description: 'Acme Corp Payroll',
    merchant: 'Acme Corp',
    categoryId: 'cat_income_salary',
    amount: 4200,
    currency: 'USD',
    direction: 'inflow',
    occurredAt: iso(3),
    status: 'posted',
  },
  {
    id: 'txn_002',
    accountId: 'acc_tbank_checking',
    description: 'Mercado Pago Top-up',
    categoryId: 'cat_transfer',
    amount: 500,
    currency: 'USD',
    direction: 'outflow',
    occurredAt: iso(5),
    status: 'posted',
  },
  {
    id: 'txn_003',
    accountId: 'acc_mercado_wallet',
    description: 'Dia Supermercado',
    merchant: 'DIA Market',
    categoryId: 'cat_expense_groceries',
    amount: 42000,
    currency: 'ARS',
    direction: 'outflow',
    occurredAt: iso(6),
    status: 'posted',
  },
  {
    id: 'txn_004',
    accountId: 'acc_tbank_checking',
    description: 'Ride Share',
    merchant: 'Cabify',
    categoryId: 'cat_expense_transport',
    amount: 34,
    currency: 'USD',
    direction: 'outflow',
    occurredAt: iso(2),
    status: 'posted',
  },
  {
    id: 'txn_005',
    accountId: 'acc_tbank_card',
    description: 'Spotify Family',
    merchant: 'Spotify',
    categoryId: 'cat_expense_fun',
    amount: 18,
    currency: 'USD',
    direction: 'outflow',
    occurredAt: iso(1),
    status: 'posted',
  },
  {
    id: 'txn_006',
    accountId: 'acc_tbank_card',
    description: 'Dinner @ Osaka',
    merchant: 'Osaka BA',
    categoryId: 'cat_expense_dining',
    amount: 120,
    currency: 'USD',
    direction: 'outflow',
    occurredAt: iso(8),
    status: 'posted',
  },
  {
    id: 'txn_007',
    accountId: 'acc_mercado_wallet',
    description: 'Refund LATAM',
    categoryId: 'cat_income_refund',
    amount: 75000,
    currency: 'ARS',
    direction: 'inflow',
    occurredAt: iso(9),
    status: 'posted',
  },
  {
    id: 'txn_008',
    accountId: 'acc_tbank_checking',
    description: 'Apartment Rent',
    categoryId: 'cat_expense_housing',
    amount: 950,
    currency: 'USD',
    direction: 'outflow',
    occurredAt: iso(12),
    status: 'posted',
  },
  {
    id: 'txn_009',
    accountId: 'acc_tbank_checking',
    description: 'Weekly produce',
    categoryId: 'cat_expense_groceries',
    amount: 86,
    currency: 'USD',
    direction: 'outflow',
    occurredAt: iso(10),
    status: 'posted',
  },
  {
    id: 'txn_010',
    accountId: 'acc_manual_cash',
    description: 'Farmers market',
    categoryId: 'cat_expense_groceries',
    amount: 45,
    currency: 'USD',
    direction: 'outflow',
    occurredAt: iso(11),
    status: 'posted',
  },
];

const monthsBack = (count: number) => {
  const months: string[] = [];
  const cursor = new Date(now);
  cursor.setUTCDate(1);
  for (let i = count - 1; i >= 0; i -= 1) {
    const d = new Date(
      Date.UTC(cursor.getUTCFullYear(), cursor.getUTCMonth() - i, 1),
    );
    const key = `${d.getUTCFullYear()}-${`${d.getUTCMonth() + 1}`.padStart(2, '0')}`;
    months.push(key);
  }
  return months;
};

const summarizeCashFlow = (): CashFlowPoint[] => {
  const map = new Map<string, CashFlowPoint>();
  monthsBack(6).forEach((month) =>
    map.set(month, { month, income: 0, expenses: 0 }),
  );

  transactions.forEach((txn) => {
    const month = txn.occurredAt.slice(0, 7);
    if (!map.has(month)) {
      map.set(month, { month, income: 0, expenses: 0 });
    }
    const bucket = map.get(month)!;
    const value = toUsd(txn.amount, txn.currency);
    if (txn.direction === 'inflow') {
      bucket.income += value;
    } else {
      bucket.expenses += value;
    }
  });

  return Array.from(map.values())
    .sort((a, b) => a.month.localeCompare(b.month))
    .map((item) => ({
      ...item,
      income: Number(item.income.toFixed(2)),
      expenses: Number(item.expenses.toFixed(2)),
    }));
};

const summarizeCategories = (): CategoryDistributionPoint[] => {
  const expenses = transactions.filter((txn) => txn.direction === 'outflow');
  const totals = new Map<string, number>();
  expenses.forEach((txn) => {
    const value = toUsd(txn.amount, txn.currency);
    totals.set(txn.categoryId, (totals.get(txn.categoryId) ?? 0) + value);
  });
  const grandTotal = Array.from(totals.values()).reduce((sum, v) => sum + v, 0);
  return Array.from(totals.entries()).map(([categoryId, amount]) => {
    const category = categories.find((c) => c.id === categoryId);
    return {
      categoryId,
      amount: Number(amount.toFixed(2)),
      percentage: grandTotal
        ? Number(((amount / grandTotal) * 100).toFixed(1))
        : 0,
      type: category?.type ?? 'expense',
    } satisfies CategoryDistributionPoint;
  });
};

const buildBalanceTrend = (cashFlow: CashFlowPoint[]): BalanceTrendPoint[] => {
  const netWorthUsd = accounts.reduce(
    (sum, account) => sum + toUsd(account.balance, account.currency),
    0,
  );
  let rolling =
    netWorthUsd -
    (cashFlow[cashFlow.length - 1]?.income ?? 0) +
    (cashFlow[cashFlow.length - 1]?.expenses ?? 0);
  return cashFlow.map((period) => {
    rolling += period.income - period.expenses;
    return {
      date: `${period.month}-01`,
      balance: Number(rolling.toFixed(2)),
    } satisfies BalanceTrendPoint;
  });
};

const buildBudgets = (): BudgetSummary[] => {
  const month = `${now.getFullYear()}-${`${now.getMonth() + 1}`.padStart(2, '0')}`;
  const allocations: BudgetAllocation[] = [
    {
      categoryId: 'cat_expense_groceries',
      limit: 600,
      spent: 131,
      currency: 'USD',
    },
    {
      categoryId: 'cat_expense_dining',
      limit: 300,
      spent: 120,
      currency: 'USD',
    },
    {
      categoryId: 'cat_expense_transport',
      limit: 180,
      spent: 34,
      currency: 'USD',
    },
    {
      categoryId: 'cat_expense_fun',
      limit: 120,
      spent: 18,
      currency: 'USD',
    },
  ];
  return [
    {
      id: `budget-${month}`,
      month,
      allocations,
    },
  ];
};

export const buildDashboardOverview = (): DashboardOverview => {
  const cashFlow = summarizeCashFlow();
  const balanceTrend = buildBalanceTrend(cashFlow);
  return {
    netWorth: Number(
      accounts
        .reduce(
          (sum, account) => sum + toUsd(account.balance, account.currency),
          0,
        )
        .toFixed(2),
    ),
    currency: 'USD',
    cashFlow,
    balanceTrend,
    categoryDistribution: summarizeCategories(),
  };
};

export const budgets = buildBudgets();
