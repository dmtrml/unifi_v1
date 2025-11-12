import type {
  Account,
  Category,
  DashboardResponse,
  Transaction,
} from '@unifi/types';

const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:4000';

async function fetchJson<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE}${path}`, {
    ...init,
    headers: {
      'Content-Type': 'application/json',
      ...(init?.headers || {}),
    },
    cache: 'no-store',
  });

  if (!response.ok) {
    throw new Error(`API ${path} failed with ${response.status}`);
  }

  return response.json() as Promise<T>;
}

export const getAccounts = () => fetchJson<Account[]>('/accounts');

export const getTransactions = (params?: { limit?: number; accountId?: string }) => {
  const search = new URLSearchParams();
  if (params?.limit) search.set('limit', params.limit.toString());
  if (params?.accountId) search.set('accountId', params.accountId);
  const query = search.toString();
  const suffix = query ? `?${query}` : '';
  return fetchJson<Transaction[]>(`/transactions${suffix}`);
};

export const getCategories = () => fetchJson<Category[]>('/categories');

export const getDashboard = () => fetchJson<DashboardResponse>('/dashboard/overview');
