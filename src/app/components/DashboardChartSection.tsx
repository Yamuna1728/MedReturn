'use client';

import React, { useState } from 'react';
import dynamic from 'next/dynamic';
import { Skeleton } from '@/components/ui/LoadingSkeleton';

const ExpiryDistributionChart = dynamic(() => import('./ExpiryDistributionChart'), {
  ssr: false,
  loading: () => <Skeleton className="h-[220px] w-full" />,
});

const TransferTrendChart = dynamic(() => import('./TransferTrendChart'), {
  ssr: false,
  loading: () => <Skeleton className="h-[220px] w-full" />,
});

const TABS = [
  { id: 'tab-expiry', label: 'Expiry Risk Distribution' },
  { id: 'tab-transfers', label: 'Transfer Activity (7d)' },
];

export default function DashboardChartSection() {
  const [activeTab, setActiveTab] = useState('tab-expiry');

  return (
    <div className="card p-5">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-base font-semibold text-foreground">Supply Analytics</h2>
        <div className="flex items-center bg-muted rounded-lg p-0.5 gap-0.5">
          {TABS?.map((tab) => (
            <button
              key={tab?.id}
              onClick={() => setActiveTab(tab?.id)}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-all duration-150 ${
                activeTab === tab?.id
                  ? 'bg-card text-foreground shadow-card'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              {tab?.label}
            </button>
          ))}
        </div>
      </div>
      <div className="fade-in">
        {activeTab === 'tab-expiry' ? <ExpiryDistributionChart /> : <TransferTrendChart />}
      </div>
    </div>
  );
}