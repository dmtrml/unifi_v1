'use client';

import type { CashFlowPoint } from '@unifi/types';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

interface Props {
  data: CashFlowPoint[];
}

const formatter = (value: number) => `$${value.toLocaleString()}`;

export function CashFlowChart({ data }: Props) {
  return (
    <ResponsiveContainer width="100%" height={280}>
      <BarChart data={data} margin={{ top: 12, right: 12, left: 0, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#1f2a44" />
        <XAxis dataKey="month" stroke="#94a3b8" tickLine={false} axisLine={false} />
        <YAxis stroke="#94a3b8" tickLine={false} axisLine={false} tickFormatter={formatter} />
        <Tooltip
          contentStyle={{ background: '#0f172a', border: '1px solid #1e293b', borderRadius: 12 }}
          formatter={formatter}
        />
        <Legend />
        <Bar dataKey="income" fill="#34d399" radius={[6, 6, 0, 0]} name="Inflow" />
        <Bar dataKey="expenses" fill="#f97316" radius={[6, 6, 0, 0]} name="Outflow" />
      </BarChart>
    </ResponsiveContainer>
  );
}
