import React from 'react';
import AppLayout from '@/components/AppLayout';
import ColdChainHeader from './components/ColdChainHeader';
import NodeGrid from './components/NodeGrid';
import ColdChainCharts from './components/ColdChainCharts';
import AnomalyAlertPanel from './components/AnomalyAlertPanel';
import ColdChainSimControls from './components/ColdChainSimControls';

export default function ColdChainMonitorPage() {
  return (
    <AppLayout
      pageTitle="Cold Chain Monitor"
      pageSubtitle="Live ESP32 IoT telemetry · Temperature & humidity surveillance · 6 nodes active"
    >
      <ColdChainSimControls />
      <ColdChainHeader />
      <div className="mt-5 grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2 space-y-6">
          <NodeGrid />
          <ColdChainCharts />
        </div>
        <div>
          <AnomalyAlertPanel />
        </div>
      </div>
    </AppLayout>
  );
}