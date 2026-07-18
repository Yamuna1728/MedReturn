'use client';

import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

// Backend integration: GET /reports/dashboard → transfer trend data
const TRANSFER_DATA = [
  { day: 'Jul 12', initiated: 8, approved: 6, rejected: 1 },
  { day: 'Jul 13', initiated: 12, approved: 10, rejected: 2 },
  { day: 'Jul 14', initiated: 7, approved: 7, rejected: 0 },
  { day: 'Jul 15', initiated: 15, approved: 11, rejected: 3 },
  { day: 'Jul 16', initiated: 9, approved: 8, rejected: 1 },
  { day: 'Jul 17', initiated: 18, approved: 14, rejected: 2 },
  { day: 'Jul 18', initiated: 17, approved: 12, rejected: 2 },
];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-card border border-border rounded-lg shadow-modal px-3 py-2 space-y-1">
      <p className="text-xs font-semibold text-muted-foreground">{label}</p>
      {payload.map((p: any) => (
        <div key={`tt-${p.dataKey}`} className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full" style={{ background: p.color }} />
          <span className="text-xs text-foreground capitalize">{p.dataKey}:</span>
          <span className="text-xs font-bold text-foreground">{p.value}</span>
        </div>
      ))}
    </div>
  );
};

export default function TransferTrendChart() {
  return (
    <ResponsiveContainer width="100%" height={220}>
      <AreaChart data={TRANSFER_DATA} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
        <defs>
          <linearGradient id="gradInitiated" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.25} />
            <stop offset="95%" stopColor="var(--primary)" stopOpacity={0.02} />
          </linearGradient>
          <linearGradient id="gradApproved" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="var(--success)" stopOpacity={0.2} />
            <stop offset="95%" stopColor="var(--success)" stopOpacity={0.02} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
        <XAxis dataKey="day" tick={{ fontSize: 11, fill: 'var(--muted-foreground)', fontFamily: 'var(--font-dm-sans)' }} axisLine={false} tickLine={false} />
        <YAxis tick={{ fontSize: 11, fill: 'var(--muted-foreground)', fontFamily: 'var(--font-dm-sans)' }} axisLine={false} tickLine={false} />
        <Tooltip content={<CustomTooltip />} />
        <Area type="monotone" dataKey="initiated" stroke="var(--primary)" strokeWidth={2} fill="url(#gradInitiated)" />
        <Area type="monotone" dataKey="approved" stroke="var(--success)" strokeWidth={2} fill="url(#gradApproved)" />
        <Area type="monotone" dataKey="rejected" stroke="var(--danger)" strokeWidth={1.5} fill="none" strokeDasharray="4 2" />
      </AreaChart>
    </ResponsiveContainer>
  );
}