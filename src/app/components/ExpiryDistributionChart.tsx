'use client';

import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts';

// Backend integration: GET /ai/expiry-risk → returns risk distribution buckets
const EXPIRY_DATA = [
  { bucket: '≤7d', count: 23, risk: 'critical' },
  { bucket: '8–14d', count: 31, risk: 'high' },
  { bucket: '15–30d', count: 35, risk: 'medium' },
  { bucket: '31–60d', count: 58, risk: 'low' },
  { bucket: '61–90d', count: 94, risk: 'safe' },
  { bucket: '>90d', count: 312, risk: 'safe' },
];

const RISK_COLORS: Record<string, string> = {
  critical: 'var(--danger)',
  high: 'var(--warning)',
  medium: 'var(--accent)',
  low: 'var(--info)',
  safe: 'var(--primary)',
};

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-card border border-border rounded-lg shadow-modal px-3 py-2">
      <p className="text-xs font-semibold text-foreground mb-0.5">Expiry: {label}</p>
      <p className="text-sm font-bold text-foreground">{payload[0].value} batches</p>
    </div>
  );
};

export default function ExpiryDistributionChart() {
  return (
    <ResponsiveContainer width="100%" height={220}>
      <BarChart data={EXPIRY_DATA} barSize={32} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
        <XAxis dataKey="bucket" tick={{ fontSize: 11, fill: 'var(--muted-foreground)', fontFamily: 'var(--font-dm-sans)' }} axisLine={false} tickLine={false} />
        <YAxis tick={{ fontSize: 11, fill: 'var(--muted-foreground)', fontFamily: 'var(--font-dm-sans)' }} axisLine={false} tickLine={false} />
        <Tooltip content={<CustomTooltip />} cursor={{ fill: 'var(--muted)', opacity: 0.5 }} />
        <Bar dataKey="count" radius={[4, 4, 0, 0]}>
          {EXPIRY_DATA.map((entry) => (
            <Cell key={`cell-expiry-${entry.bucket}`} fill={RISK_COLORS[entry.risk]} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}