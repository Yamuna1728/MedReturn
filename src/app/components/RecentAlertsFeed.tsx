'use client';

import React from 'react';
import { Thermometer, Clock, AlertTriangle, Package, Wifi, ChevronRight } from 'lucide-react';
import { toast } from 'sonner';

// Backend integration: GET /alerts → returns recent alerts sorted by severity + timestamp
const ALERTS = [
  {
    id: 'alert-temp-001',
    type: 'Temperature',
    severity: 'critical' as const,
    message: 'ICU Vaccine Fridge exceeded 8°C threshold',
    detail: 'Node ESP32-B2E7 · 9.1°C · 8m ago',
    icon: 'thermometer',
    time: '15:04',
  },
  {
    id: 'alert-expiry-002',
    type: 'Expiry',
    severity: 'critical' as const,
    message: 'Insulin Glargine batch expires in 4 days',
    detail: 'BATCH-INS-2847 · 120 vials at risk',
    icon: 'clock',
    time: '14:58',
  },
  {
    id: 'alert-humidity-003',
    type: 'Humidity',
    severity: 'warning' as const,
    message: 'Pharmacy ambient humidity elevated',
    detail: 'Node ESP32-C3D9 · 71% RH (max 65%)',
    icon: 'alert',
    time: '14:45',
  },
  {
    id: 'alert-stockout-004',
    type: 'Stockout',
    severity: 'warning' as const,
    message: 'Ondansetron 4mg running low',
    detail: 'Sunrise NGO Clinic · 12 strips remaining',
    icon: 'package',
    time: '14:31',
  },
  {
    id: 'alert-offline-005',
    type: 'Connectivity',
    severity: 'info' as const,
    message: 'Node WARD-2A went offline',
    detail: 'ESP32-D4F1 · Last seen 14:20',
    icon: 'wifi',
    time: '14:20',
  },
];

const ICON_MAP: Record<string, React.ElementType> = {
  thermometer: Thermometer,
  clock: Clock,
  alert: AlertTriangle,
  package: Package,
  wifi: Wifi,
};

const SEVERITY_STYLES = {
  critical: { dot: 'bg-danger animate-pulse', text: 'text-danger', bg: 'hover:bg-danger-bg' },
  warning: { dot: 'bg-warning', text: 'text-warning-foreground', bg: 'hover:bg-warning-bg' },
  info: { dot: 'bg-info', text: 'text-info-foreground', bg: 'hover:bg-info-bg' },
};

export default function RecentAlertsFeed() {
  return (
    <div className="card p-5 h-full flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-base font-semibold text-foreground">Active Alerts</h2>
        <span className="badge-danger">8 active</span>
      </div>

      <div className="flex-1 space-y-1 overflow-y-auto scrollbar-thin">
        {ALERTS.map((alert) => {
          const Icon = ICON_MAP[alert.icon];
          const styles = SEVERITY_STYLES[alert.severity];

          return (
            <div
              key={alert.id}
              className={`flex items-start gap-3 p-2.5 rounded-lg cursor-pointer transition-colors duration-120 row-hover ${styles.bg} group`}
              onClick={() => toast.info(`Alert: ${alert.message}`, { duration: 3000 })}
            >
              <div className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${styles.dot}`} />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-0.5">
                  <span className={`text-xs font-bold ${styles.text}`}>{alert.type}</span>
                  <span className="text-xs text-muted-foreground">{alert.time}</span>
                </div>
                <p className="text-xs font-medium text-foreground leading-tight">{alert.message}</p>
                <p className="text-xs text-muted-foreground mt-0.5 truncate">{alert.detail}</p>
              </div>
              <ChevronRight size={13} className="text-muted-foreground flex-shrink-0 mt-1 opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          );
        })}
      </div>

      <button className="mt-3 w-full text-xs font-semibold text-primary hover:text-primary-dark text-center py-2 hover:bg-primary/5 rounded-lg transition-colors border-t border-border pt-3">
        View all 8 alerts →
      </button>
    </div>
  );
}