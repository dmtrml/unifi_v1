'use client';

import type { BalanceTrendPoint } from '@unifi/types';
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

interface Props {
  data: BalanceTrendPoint[];
}

const formatter = (value: number) => `$${value.toLocaleString()}`;

export function BalanceTrendChart({ data }: Props) {
  return (
    <ResponsiveContainer width="100%" height={280}>
      <LineChart data={data} margin={{ top: 12, right: 12, left: 0, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#1f2a44" />
        <XAxis dataKey="date" stroke="#94a3b8" tickFormatter={(value) => value.slice(0, 7)} tickLine={false} axisLine={false} />
        <YAxis stroke="#94a3b8" tickLine={false} axisLine={false} tickFormatter={formatter} />
        <Tooltip
          contentStyle={{ background: '#0f172a', border: '1px solid #1e293b', borderRadius: 12 }}
          formatter={formatter}
        />
        <Line type="monotone" dataKey="balance" stroke="#60a5fa" strokeWidth={3} dot={false} />
      </LineChart>
    </ResponsiveContainer>
  );
}
