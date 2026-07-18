'use client';

import React from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from 'recharts';

// Backend integration: GET /sensor/history?node_id=X&hours=24 → returns time-series readings
const TEMP_DATA_BY_NODE: Record<string, { time: string; temp: number; breach: boolean }[]> = {
  'chart-node-icu-vax': [
    { time: '03:00', temp: 4.1, breach: false }, { time: '04:00', temp: 4.3, breach: false },
    { time: '05:00', temp: 4.0, breach: false }, { time: '06:00', temp: 4.5, breach: false },
    { time: '07:00', temp: 5.2, breach: false }, { time: '08:00', temp: 5.8, breach: false },
    { time: '09:00', temp: 6.1, breach: false }, { time: '10:00', temp: 6.8, breach: false },
    { time: '11:00', temp: 7.4, breach: false }, { time: '12:00', temp: 7.9, breach: false },
    { time: '13:00', temp: 8.6, breach: true },  { time: '14:00', temp: 9.1, breach: true },
    { time: '15:00', temp: 9.1, breach: true },
  ],
  'chart-node-icu-cold': [
    { time: '03:00', temp: 3.8, breach: false }, { time: '04:00', temp: 3.9, breach: false },
    { time: '05:00', temp: 4.0, breach: false }, { time: '06:00', temp: 4.1, breach: false },
    { time: '07:00', temp: 4.3, breach: false }, { time: '08:00', temp: 4.2, breach: false },
    { time: '09:00', temp: 4.4, breach: false }, { time: '10:00', temp: 4.1, breach: false },
    { time: '11:00', temp: 4.0, breach: false }, { time: '12:00', temp: 4.2, breach: false },
    { time: '13:00', temp: 4.3, breach: false }, { time: '14:00', temp: 4.2, breach: false },
    { time: '15:00', temp: 4.2, breach: false },
  ],
  'chart-node-pharm': [
    { time: '03:00', temp: 21.2, breach: false }, { time: '04:00', temp: 21.0, breach: false },
    { time: '05:00', temp: 20.8, breach: false }, { time: '06:00', temp: 21.4, breach: false },
    { time: '07:00', temp: 22.1, breach: false }, { time: '08:00', temp: 22.8, breach: false },
    { time: '09:00', temp: 23.4, breach: false }, { time: '10:00', temp: 23.9, breach: false },
    { time: '11:00', temp: 24.1, breach: false }, { time: '12:00', temp: 24.3, breach: false },
    { time: '13:00', temp: 23.8, breach: false }, { time: '14:00', temp: 23.1, breach: false },
    { time: '15:00', temp: 22.8, breach: false },
  ],
  'chart-node-wh': [
    { time: '03:00', temp: 3.5, breach: false }, { time: '04:00', temp: 3.6, breach: false },
    { time: '05:00', temp: 3.7, breach: false }, { time: '06:00', temp: 3.8, breach: false },
    { time: '07:00', temp: 3.9, breach: false }, { time: '08:00', temp: 4.0, breach: false },
    { time: '09:00', temp: 3.8, breach: false }, { time: '10:00', temp: 3.7, breach: false },
    { time: '11:00', temp: 3.8, breach: false }, { time: '12:00', temp: 3.9, breach: false },
    { time: '13:00', temp: 3.8, breach: false }, { time: '14:00', temp: 3.8, breach: false },
    { time: '15:00', temp: 3.8, breach: false },
  ],
  'chart-node-ngo': [
    { time: '03:00', temp: 24.1, breach: false }, { time: '04:00', temp: 23.8, breach: false },
    { time: '05:00', temp: 23.5, breach: false }, { time: '06:00', temp: 24.0, breach: false },
    { time: '07:00', temp: 24.8, breach: false }, { time: '08:00', temp: 25.4, breach: false },
    { time: '09:00', temp: 26.1, breach: false }, { time: '10:00', temp: 26.8, breach: false },
    { time: '11:00', temp: 27.1, breach: false }, { time: '12:00', temp: 27.3, breach: false },
    { time: '13:00', temp: 26.9, breach: false }, { time: '14:00', temp: 26.5, breach: false },
    { time: '15:00', temp: 26.3, breach: false },
  ],
  'chart-node-hf': [
    { time: '03:00', temp: 5.4, breach: false }, { time: '04:00', temp: 5.5, breach: false },
    { time: '05:00', temp: 5.3, breach: false }, { time: '06:00', temp: 5.6, breach: false },
    { time: '07:00', temp: 5.7, breach: false }, { time: '08:00', temp: 5.8, breach: false },
    { time: '09:00', temp: 5.6, breach: false }, { time: '10:00', temp: 5.5, breach: false },
    { time: '11:00', temp: 5.6, breach: false }, { time: '12:00', temp: 5.7, breach: false },
    { time: '13:00', temp: 5.6, breach: false }, { time: '14:00', temp: 5.6, breach: false },
    { time: '15:00', temp: 5.6, breach: false },
  ],
};

const REF_LINES: Record<string, number> = {
  'chart-node-icu-vax': 8,
  'chart-node-icu-cold': 8,
  'chart-node-pharm': 30,
  'chart-node-wh': 8,
  'chart-node-ngo': 30,
  'chart-node-hf': 8,
};

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  const isBreach = payload[0]?.payload?.breach;
  return (
    <div className="bg-card border border-border rounded-lg shadow-modal px-3 py-2">
      <p className="text-xs text-muted-foreground mb-0.5">{label}</p>
      <p className={`text-sm font-bold tabular-nums ${isBreach ? 'text-danger' : 'text-foreground'}`}>
        {payload[0].value}°C {isBreach ? '⚠ BREACH' : ''}
      </p>
    </div>
  );
};

interface Props { nodeId: string; }

export default function TemperatureHistoryChart({ nodeId }: Props) {
  const data = TEMP_DATA_BY_NODE[nodeId] ?? TEMP_DATA_BY_NODE['chart-node-icu-vax'];
  const refTemp = REF_LINES[nodeId] ?? 8;
  const hasBreach = data.some((d) => d.breach);

  return (
    <ResponsiveContainer width="100%" height={240}>
      <AreaChart data={data} margin={{ top: 8, right: 4, left: -20, bottom: 0 }}>
        <defs>
          <linearGradient id="gradTemp" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor={hasBreach ? 'var(--danger)' : 'var(--primary)'} stopOpacity={0.25} />
            <stop offset="95%" stopColor={hasBreach ? 'var(--danger)' : 'var(--primary)'} stopOpacity={0.02} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
        <XAxis dataKey="time" tick={{ fontSize: 11, fill: 'var(--muted-foreground)', fontFamily: 'var(--font-dm-sans)' }} axisLine={false} tickLine={false} />
        <YAxis tick={{ fontSize: 11, fill: 'var(--muted-foreground)', fontFamily: 'var(--font-dm-sans)' }} axisLine={false} tickLine={false} />
        <Tooltip content={<CustomTooltip />} />
        <ReferenceLine
          y={refTemp}
          stroke="var(--danger)"
          strokeDasharray="4 3"
          strokeWidth={1.5}
          label={{ value: `Max ${refTemp}°C`, position: 'right', fontSize: 10, fill: 'var(--danger)' }}
        />
        <Area
          type="monotone"
          dataKey="temp"
          stroke={hasBreach ? 'var(--danger)' : 'var(--primary)'}
          strokeWidth={2}
          fill="url(#gradTemp)"
          dot={(props: any) => {
            const { cx, cy, payload } = props;
            if (!payload.breach) return <circle key={`dot-temp-${payload.time}`} cx={cx} cy={cy} r={0} fill="none" />;
            return <circle key={`dot-breach-${payload.time}`} cx={cx} cy={cy} r={4} fill="var(--danger)" stroke="white" strokeWidth={1.5} />;
          }}
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}