import React from 'react';

// Backend integration: GET /reports/dashboard → impact aggregates
const IMPACT_DATA = [
  {
    id: 'impact-saved',
    label: 'Medicines Saved',
    value: '12,847',
    unit: 'units',
    icon: '💊',
    change: '+342 this month',
    positive: true,
  },
  {
    id: 'impact-patients',
    label: 'Patients Helped',
    value: '4,213',
    unit: 'patients',
    icon: '🏥',
    change: '+89 this week',
    positive: true,
  },
  {
    id: 'impact-co2',
    label: 'CO₂ Avoided',
    value: '1.8',
    unit: 'tonnes',
    icon: '🌿',
    change: 'vs. disposal',
    positive: true,
  },
  {
    id: 'impact-cost',
    label: 'Cost Savings',
    value: '₹38.2L',
    unit: 'INR',
    icon: '💰',
    change: '+₹4.1L this month',
    positive: true,
  },
];

export default function ImpactMetrics() {
  return (
    <div className="card p-5">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-base font-semibold text-foreground">Social Impact Metrics</h2>
        <span className="text-xs text-muted-foreground">FY 2025–26 cumulative</span>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {IMPACT_DATA?.map((item) => (
          <div key={item?.id} className="flex flex-col items-center text-center p-3 bg-muted/40 rounded-xl border border-border">
            <span className="text-2xl mb-1.5">{item?.icon}</span>
            <p className="text-xl font-bold text-foreground tabular-nums leading-tight">{item?.value}</p>
            <p className="text-xs text-muted-foreground font-medium">{item?.unit}</p>
            <p className="text-xs font-semibold text-foreground mt-1">{item?.label}</p>
            <p className="text-xs text-success-foreground mt-0.5">{item?.change}</p>
          </div>
        ))}
      </div>
    </div>
  );
}