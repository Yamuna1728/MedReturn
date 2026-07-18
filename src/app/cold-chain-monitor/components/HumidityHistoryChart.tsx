'use client';

import React from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from 'recharts';

// Backend integration: GET /sensor/history?node_id=X&hours=24&metric=humidity
const HUM_DATA_BY_NODE: Record<string, { time: string; humidity: number }[]> = {
  'chart-node-icu-vax': [
    { time: '03:00', humidity: 42 }, { time: '04:00', humidity: 43 }, { time: '05:00', humidity: 44 },
    { time: '06:00', humidity: 46 }, { time: '07:00', humidity: 48 }, { time: '08:00', humidity: 50 },
    { time: '09:00', humidity: 52 }, { time: '10:00', humidity: 53 }, { time: '11:00', humidity: 54 },
    { time: '12:00', humidity: 55 }, { time: '13:00', humidity: 55 }, { time: '14:00', humidity: 55 },
    { time: '15:00', humidity: 55 },
  ],
  'chart-node-icu-cold': [
    { time: '03:00', humidity: 36 }, { time: '04:00', humidity: 37 }, { time: '05:00', humidity: 37 },
    { time: '06:00', humidity: 38 }, { time: '07:00', humidity: 38 }, { time: '08:00', humidity: 39 },
    { time: '09:00', humidity: 38 }, { time: '10:00', humidity: 38 }, { time: '11:00', humidity: 37 },
    { time: '12:00', humidity: 38 }, { time: '13:00', humidity: 38 }, { time: '14:00', humidity: 38 },
    { time: '15:00', humidity: 38 },
  ],
  'chart-node-pharm': [
    { time: '03:00', humidity: 58 }, { time: '04:00', humidity: 59 }, { time: '05:00', humidity: 60 },
    { time: '06:00', humidity: 62 }, { time: '07:00', humidity: 64 }, { time: '08:00', humidity: 66 },
    { time: '09:00', humidity: 68 }, { time: '10:00', humidity: 70 }, { time: '11:00', humidity: 71 },
    { time: '12:00', humidity: 72 }, { time: '13:00', humidity: 71 }, { time: '14:00', humidity: 71 },
    { time: '15:00', humidity: 71 },
  ],
  'chart-node-wh': [
    { time: '03:00', humidity: 40 }, { time: '04:00', humidity: 41 }, { time: '05:00', humidity: 41 },
    { time: '06:00', humidity: 42 }, { time: '07:00', humidity: 42 }, { time: '08:00', humidity: 43 },
    { time: '09:00', humidity: 42 }, { time: '10:00', humidity: 42 }, { time: '11:00', humidity: 42 },
    { time: '12:00', humidity: 42 }, { time: '13:00', humidity: 42 }, { time: '14:00', humidity: 42 },
    { time: '15:00', humidity: 42 },
  ],
  'chart-node-ngo': [
    { time: '03:00', humidity: 52 }, { time: '04:00', humidity: 53 }, { time: '05:00', humidity: 54 },
    { time: '06:00', humidity: 55 }, { time: '07:00', humidity: 56 }, { time: '08:00', humidity: 57 },
    { time: '09:00', humidity: 57 }, { time: '10:00', humidity: 58 }, { time: '11:00', humidity: 58 },
    { time: '12:00', humidity: 58 }, { time: '13:00', humidity: 58 }, { time: '14:00', humidity: 58 },
    { time: '15:00', humidity: 58 },
  ],
  'chart-node-hf': [
    { time: '03:00', humidity: 33 }, { time: '04:00', humidity: 34 }, { time: '05:00', humidity: 34 },
    { time: '06:00', humidity: 35 }, { time: '07:00', humidity: 35 }, { time: '08:00', humidity: 35 },
    { time: '09:00', humidity: 35 }, { time: '10:00', humidity: 35 }, { time: '11:00', humidity: 35 },
    { time: '12:00', humidity: 35 }, { time: '13:00', humidity: 35 }, { time: '14:00', humidity: 35 },
    { time: '15:00', humidity: 35 },
  ],
};

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  const val = payload[0].value;
  const breach = val > 65;
  return (
    <div className="bg-card border border-border rounded-lg shadow-modal px-3 py-2">
      <p className="text-xs text-muted-foreground mb-0.5">{label}</p>
      <p className={`text-sm font-bold tabular-nums ${breach ? 'text-warning-foreground' : 'text-foreground'}`}>
        {val}% RH {breach ? '⚠ HIGH' : ''}
      </p>
    </div>
  );
};

interface Props { nodeId: string; }

export default function HumidityHistoryChart({ nodeId }: Props) {
  const data = HUM_DATA_BY_NODE[nodeId] ?? HUM_DATA_BY_NODE['chart-node-icu-vax'];

  return (
    <ResponsiveContainer width="100%" height={180}>
      <LineChart data={data} margin={{ top: 8, right: 4, left: -20, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
        <XAxis dataKey="time" tick={{ fontSize: 11, fill: 'var(--muted-foreground)', fontFamily: 'var(--font-dm-sans)' }} axisLine={false} tickLine={false} />
        <YAxis tick={{ fontSize: 11, fill: 'var(--muted-foreground)', fontFamily: 'var(--font-dm-sans)' }} axisLine={false} tickLine={false} domain={[20, 90]} />
        <Tooltip content={<CustomTooltip />} />
        <ReferenceLine
          y={65}
          stroke="var(--warning)"
          strokeDasharray="4 3"
          strokeWidth={1.5}
          label={{ value: 'Max 65%', position: 'right', fontSize: 10, fill: 'var(--warning-foreground)' }}
        />
        <Line
          type="monotone"
          dataKey="humidity"
          stroke="var(--info)"
          strokeWidth={2}
          dot={false}
          activeDot={{ r: 4, fill: 'var(--info)', stroke: 'white', strokeWidth: 1.5 }}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}