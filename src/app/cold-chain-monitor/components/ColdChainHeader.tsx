import React from 'react';

// Backend integration: GET /sensor/live → aggregated node health summary
const SUMMARY = [
  { id: 'cc-normal', label: 'Normal Nodes', value: '4', color: 'text-success-foreground', bg: 'bg-success-bg border-success/20' },
  { id: 'cc-warning', label: 'Warning', value: '1', color: 'text-warning-foreground', bg: 'bg-warning-bg border-warning/20' },
  { id: 'cc-critical', label: 'Critical', value: '1', color: 'text-danger', bg: 'bg-danger-bg border-danger/20' },
  { id: 'cc-offline', label: 'Offline', value: '0', color: 'text-muted-foreground', bg: 'bg-muted border-border' },
  { id: 'cc-avg-temp', label: 'Avg Temperature', value: '6.4°C', color: 'text-foreground', bg: 'bg-card border-border' },
  { id: 'cc-avg-hum', label: 'Avg Humidity', value: '52%', color: 'text-info-foreground', bg: 'bg-info-bg border-info/20' },
];

export default function ColdChainHeader() {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
      {SUMMARY?.map((s) => (
        <div key={s?.id} className={`rounded-xl border px-4 py-3 text-center shadow-card ${s?.bg}`}>
          <p className={`text-2xl font-bold tabular-nums ${s?.color}`}>{s?.value}</p>
          <p className="text-xs font-semibold text-muted-foreground mt-0.5">{s?.label}</p>
        </div>
      ))}
    </div>
  );
}