import React from 'react';
import KpiCard from './KpiCard';

// Backend integration: GET /reports/dashboard → returns KPI aggregates
const KPI_DATA = [
  {
    id: 'kpi-total-batches',
    title: 'Total Active Batches',
    value: '1,247',
    change: '+34 this week',
    changeType: 'positive' as const,
    icon: 'package',
    subtitle: 'Across 5 facilities',
    variant: 'default' as const,
    colSpan: 1,
  },
  {
    id: 'kpi-expiring',
    title: 'Expiring ≤ 30 Days',
    value: '89',
    change: '↑ 12 since yesterday',
    changeType: 'negative' as const,
    icon: 'clock',
    subtitle: '23 critical (≤7 days)',
    variant: 'warning' as const,
    colSpan: 1,
  },
  {
    id: 'kpi-temp-alerts',
    title: 'Temperature Alerts',
    value: '3',
    change: 'Node ICU-02 breached',
    changeType: 'negative' as const,
    icon: 'thermometer',
    subtitle: '2 humidity, 1 temp spike',
    variant: 'danger' as const,
    colSpan: 1,
  },
  {
    id: 'kpi-transfers',
    title: 'Active Transfers',
    value: '17',
    change: '5 awaiting approval',
    changeType: 'neutral' as const,
    icon: 'truck',
    subtitle: '12 in transit · 2 flagged',
    variant: 'info' as const,
    colSpan: 1,
  },
];

export default function DashboardKpiGrid() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 2xl:grid-cols-4 gap-4">
      {KPI_DATA.map((kpi) => (
        <KpiCard key={kpi.id} {...kpi} />
      ))}
    </div>
  );
}