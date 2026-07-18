'use client';

import React, { useState } from 'react';
import dynamic from 'next/dynamic';
import { Skeleton } from '@/components/ui/LoadingSkeleton';

const TemperatureHistoryChart = dynamic(() => import('./TemperatureHistoryChart'), {
  ssr: false,
  loading: () => <Skeleton className="h-[240px] w-full" />,
});

const HumidityHistoryChart = dynamic(() => import('./HumidityHistoryChart'), {
  ssr: false,
  loading: () => <Skeleton className="h-[200px] w-full" />,
});

const NODE_OPTIONS = [
  { id: 'chart-node-icu-vax', label: 'ICU Vaccine Fridge', status: 'critical' },
  { id: 'chart-node-icu-cold', label: 'ICU Cold Storage A', status: 'normal' },
  { id: 'chart-node-pharm', label: 'Pharmacy Ambient', status: 'warning' },
  { id: 'chart-node-wh', label: 'Warehouse Cold Zone', status: 'normal' },
  { id: 'chart-node-ngo', label: 'NGO Clinic Ambient', status: 'normal' },
  { id: 'chart-node-hf', label: 'HealthFirst Fridge', status: 'normal' },
];

const STATUS_DOT: Record<string, string> = {
  normal: 'bg-success',
  warning: 'bg-warning',
  critical: 'bg-danger',
};

export default function ColdChainCharts() {
  const [selectedNode, setSelectedNode] = useState('chart-node-icu-vax');

  return (
    <div className="card p-5 space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <h2 className="text-base font-semibold text-foreground">24-Hour Telemetry History</h2>
        <div className="flex items-center gap-2">
          <label className="text-xs text-muted-foreground font-medium">Node:</label>
          <select
            value={selectedNode}
            onChange={(e) => setSelectedNode(e.target.value)}
            className="text-xs border border-border rounded-lg px-2.5 py-1.5 bg-card text-foreground outline-none focus:border-primary transition-colors"
          >
            {NODE_OPTIONS.map((opt) => (
              <option key={opt.id} value={opt.id}>{opt.label}</option>
            ))}
          </select>
          <div className="flex items-center gap-1.5">
            <span className={`w-2 h-2 rounded-full ${STATUS_DOT[NODE_OPTIONS.find(n => n.id === selectedNode)?.status ?? 'normal']}`} />
            <span className="text-xs font-medium text-muted-foreground capitalize">
              {NODE_OPTIONS.find(n => n.id === selectedNode)?.status}
            </span>
          </div>
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between mb-2">
          <p className="text-sm font-semibold text-foreground">Temperature (°C)</p>
          <div className="flex items-center gap-3 text-xs text-muted-foreground">
            <span className="flex items-center gap-1"><span className="w-3 h-0.5 bg-primary inline-block rounded" /> Actual</span>
            <span className="flex items-center gap-1"><span className="w-3 h-0.5 bg-danger inline-block rounded border-dashed" /> Safe Max (8°C)</span>
          </div>
        </div>
        <TemperatureHistoryChart nodeId={selectedNode} />
      </div>

      <div className="pt-4 border-t border-border">
        <div className="flex items-center justify-between mb-2">
          <p className="text-sm font-semibold text-foreground">Humidity (%RH)</p>
          <div className="flex items-center gap-3 text-xs text-muted-foreground">
            <span className="flex items-center gap-1"><span className="w-3 h-0.5 bg-info inline-block rounded" /> Actual</span>
            <span className="flex items-center gap-1"><span className="w-3 h-0.5 bg-warning inline-block rounded" /> Safe Max (65%)</span>
          </div>
        </div>
        <HumidityHistoryChart nodeId={selectedNode} />
      </div>
    </div>
  );
}