export type CurrencyCode = 'USD' | 'ARS' | 'BRL' | string;

export type InstitutionId = 'mercado-pago' | 't-bank' | 'manual';

export type AccountKind =
  | 'cash'
  | 'checking'
  | 'savings'
  | 'credit'
  | 'investment'
  | 'wallet';

export interface Account {
  id: string;
  name: string;
  kind: AccountKind;
  institutionId: InstitutionId;
  institutionName: string;
  currency: CurrencyCode;
  balance: number;
  availableBalance?: number;
  hidden?: boolean;
  lastSyncedAt: string;
}

export type TransactionDirection = 'inflow' | 'outflow';

export interface Transaction {
  id: string;
  accountId: string;
  description: string;
  merchant?: string;
  categoryId: string;
  amount: number;
  currency: CurrencyCode;
  direction: TransactionDirection;
  occurredAt: string;
  status: 'pending' | 'posted';
  tags?: string[];
  notes?: string;
}

export type CategoryType = 'income' | 'expense' | 'transfer';

export interface Category {
  id: string;
  name: string;
  type: CategoryType;
  icon?: string;
  color?: string;
}

export interface BudgetAllocation {
  categoryId: string;
  limit: number;
  spent: number;
  currency: CurrencyCode;
}

export interface BudgetSummary {
  id: string;
  month: string; // YYYY-MM
  allocations: BudgetAllocation[];
}

export interface CashFlowPoint {
  month: string; // YYYY-MM
  income: number;
  expenses: number;
}

export interface BalanceTrendPoint {
  date: string;
  balance: number;
}

export interface CategoryDistributionPoint {
  categoryId: string;
  amount: number;
  percentage: number;
  type: CategoryType;
}

export interface DashboardOverview {
  netWorth: number;
  currency: CurrencyCode;
  cashFlow: CashFlowPoint[];
  balanceTrend: BalanceTrendPoint[];
  categoryDistribution: CategoryDistributionPoint[];
}

export interface DashboardResponse {
  overview: DashboardOverview;
  budgets: BudgetSummary[];
}
