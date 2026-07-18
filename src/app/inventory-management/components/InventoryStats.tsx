import React from 'react';

// Backend integration: GET /inventory → aggregated stats
const STATS = [
  { id: 'inv-stat-total', label: 'Total Batches', value: '1,247', sub: 'Across all facilities', color: 'text-primary' },
  { id: 'inv-stat-active', label: 'Active', value: '1,089', sub: '87.3% of total', color: 'text-success-foreground' },
  { id: 'inv-stat-expiring', label: 'Expiring ≤30d', value: '89', sub: '23 critical ≤7d', color: 'text-warning-foreground' },
  { id: 'inv-stat-critical', label: 'Critical Score', value: '34', sub: 'Health score < 40', color: 'text-danger' },
  { id: 'inv-stat-transferred', label: 'In Transfer', value: '17', sub: '5 pending approval', color: 'text-info-foreground' },
  { id: 'inv-stat-discarded', label: 'Discarded MTD', value: '12', sub: 'July 2026', color: 'text-muted-foreground' },
];

export default function InventoryStats() {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
      {STATS?.map((stat) => (
        <div key={stat?.id} className="card px-4 py-3 text-center">
          <p className={`text-2xl font-bold tabular-nums ${stat?.color}`}>{stat?.value}</p>
          <p className="text-xs font-semibold text-foreground mt-0.5">{stat?.label}</p>
          <p className="text-xs text-muted-foreground">{stat?.sub}</p>
        </div>
      ))}
    </div>
  );
}