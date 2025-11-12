'use client';

import type { CategoryDistributionPoint } from '@unifi/types';
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';

interface Props {
  data: CategoryDistributionPoint[];
  labels: Record<string, string>;
}

const COLORS = ['#34d399', '#f97316', '#60a5fa', '#facc15', '#a855f7', '#f43f5e'];

const formatter = (value: number, name: string) => [
  `$${value.toLocaleString()}`,
  name,
];

export function CategoryDistributionChart({ data, labels }: Props) {
  const chartData = data.map((entry) => ({
    ...entry,
    name: labels[entry.categoryId] ?? entry.categoryId,
  }));
  return (
    <ResponsiveContainer width="100%" height={280}>
      <PieChart>
        <Pie data={chartData} innerRadius={70} outerRadius={110} dataKey="amount" nameKey="name" paddingAngle={2}>
          {chartData.map((entry, index) => (
            <Cell key={entry.categoryId} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>
        <Tooltip
          contentStyle={{ background: '#0f172a', border: '1px solid #1e293b', borderRadius: 12 }}
          formatter={formatter}
        />
      </PieChart>
    </ResponsiveContainer>
  );
}
