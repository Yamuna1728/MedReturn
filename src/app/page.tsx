import React from 'react';
import AppLayout from '@/components/AppLayout';
import DashboardKpiGrid from './components/DashboardKpiGrid';
import LiveIoTPanel from './components/LiveIoTPanel';
import ComplianceWidget from './components/ComplianceWidget';
import ExpiryRiskList from './components/ExpiryRiskList';
import ImpactMetrics from './components/ImpactMetrics';
import RecentAlertsFeed from './components/RecentAlertsFeed';
import DashboardChartSection from './components/DashboardChartSection';
import SimulationControls from './components/SimulationControls';

export default function DashboardPage() {
  return (
    <AppLayout
      pageTitle="Supply Intelligence Dashboard"
      pageSubtitle="Apollo City Hospital · Inventory Manager · Live as of 18 Jul 2026, 15:12 UTC"
    >
      {/* Simulation Controls — Demo Mode */}
      <SimulationControls />

      {/* KPI Hero Grid */}
      <DashboardKpiGrid />

      {/* Main Content Grid */}
      <div className="mt-6 grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Left: Charts + Expiry Risk */}
        <div className="xl:col-span-2 flex flex-col gap-6">
          <DashboardChartSection />
          <ExpiryRiskList />
        </div>

        {/* Right: IoT Panel + Compliance */}
        <div className="flex flex-col gap-6">
          <LiveIoTPanel />
          <ComplianceWidget />
        </div>
      </div>

      {/* Bottom Row */}
      <div className="mt-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <ImpactMetrics />
        </div>
        <div>
          <RecentAlertsFeed />
        </div>
      </div>
    </AppLayout>
  );
}