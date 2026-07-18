'use client';

import React, { useState } from 'react';
import { AlertTriangle, Thermometer, Droplets, WifiOff, Clock, CheckCircle, Filter,  } from 'lucide-react';
import { toast } from 'sonner';
import Icon from '@/components/ui/AppIcon';


// Backend integration: GET /alerts?type=Temperature,Humidity&status=active → returns active cold chain alerts
const ANOMALY_ALERTS = [
  {
    id: 'anomaly-001',
    type: 'Temperature' as const,
    severity: 'critical' as const,
    node: 'ICU Vaccine Fridge',
    nodeId: 'ESP32-B2E7',
    message: 'Temperature 9.1°C — exceeds max 8°C',
    detail: 'Breach started at 13:00 · Duration: 2h 12m',
    affectedBatches: ['BATCH-VAC-1093', 'BATCH-INS-2847'],
    startTime: '13:00',
    duration: '2h 12m',
    resolved: false,
  },
  {
    id: 'anomaly-002',
    type: 'Humidity' as const,
    severity: 'warning' as const,
    node: 'Pharmacy Ambient Store',
    nodeId: 'ESP32-C3D9',
    message: 'Humidity 71% — exceeds max 65%',
    detail: 'Elevated since 08:00 · Duration: 7h 12m',
    affectedBatches: ['BATCH-PAR-5521', 'BATCH-AMX-4412'],
    startTime: '08:00',
    duration: '7h 12m',
    resolved: false,
  },
  {
    id: 'anomaly-003',
    type: 'Battery' as const,
    severity: 'warning' as const,
    node: 'NGO Clinic Ambient',
    nodeId: 'ESP32-E5G2',
    message: 'Battery at 44% — replacement recommended',
    detail: 'Below 50% threshold · Est. 3 days remaining',
    affectedBatches: [],
    startTime: '12:30',
    duration: '2h 42m',
    resolved: false,
  },
  {
    id: 'anomaly-004',
    type: 'Temperature' as const,
    severity: 'info' as const,
    node: 'ICU Cold Storage A',
    nodeId: 'ESP32-A1F3',
    message: 'Temp spike resolved — returned to 4.2°C',
    detail: 'Resolved at 11:45 · Duration: 23m',
    affectedBatches: [],
    startTime: '11:22',
    duration: '23m',
    resolved: true,
  },
];

const TYPE_ICONS: Record<string, React.ElementType> = {
  Temperature: Thermometer,
  Humidity: Droplets,
  Battery: Clock,
  Connectivity: WifiOff,
};

const SEVERITY_STYLES = {
  critical: {
    border: 'border-danger/30',
    bg: 'bg-danger-bg',
    icon: 'text-danger',
    badge: 'badge-danger',
    dot: 'bg-danger animate-pulse',
  },
  warning: {
    border: 'border-warning/30',
    bg: 'bg-warning-bg',
    icon: 'text-warning-foreground',
    badge: 'badge-warning',
    dot: 'bg-warning',
  },
  info: {
    border: 'border-border',
    bg: 'bg-muted/30',
    icon: 'text-muted-foreground',
    badge: 'badge-muted',
    dot: 'bg-muted-foreground',
  },
};

type FilterType = 'all' | 'active' | 'resolved';

export default function AnomalyAlertPanel() {
  const [filter, setFilter] = useState<FilterType>('active');

  const displayed = ANOMALY_ALERTS.filter((a) => {
    if (filter === 'active') return !a.resolved;
    if (filter === 'resolved') return a.resolved;
    return true;
  });

  const activeCount = ANOMALY_ALERTS.filter((a) => !a.resolved).length;

  const handleAcknowledge = (alert: typeof ANOMALY_ALERTS[0]) => {
    // Backend integration: PUT /alerts/:id/acknowledge
    toast.success(`Alert acknowledged: ${alert.node}`, { duration: 3000 });
  };

  return (
    <div className="card p-5 h-full flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <AlertTriangle size={16} className="text-danger" />
          <h2 className="text-base font-semibold text-foreground">Anomaly Alerts</h2>
        </div>
        {activeCount > 0 && (
          <span className="badge-danger">{activeCount} active</span>
        )}
      </div>

      {/* Filter */}
      <div className="flex items-center gap-1 mb-4 bg-muted rounded-lg p-0.5">
        {(['all', 'active', 'resolved'] as FilterType[]).map((f) => (
          <button
            key={`anomaly-filter-${f}`}
            onClick={() => setFilter(f)}
            className={`flex-1 py-1.5 rounded-md text-xs font-semibold capitalize transition-all duration-150 ${
              filter === f ? 'bg-card text-foreground shadow-card' : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Alert List */}
      <div className="flex-1 space-y-3 overflow-y-auto scrollbar-thin">
        {displayed.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <div className="w-12 h-12 rounded-xl bg-success-bg flex items-center justify-center mb-3">
              <CheckCircle size={20} className="text-success-foreground" />
            </div>
            <p className="text-sm font-semibold text-foreground">All clear</p>
            <p className="text-xs text-muted-foreground mt-1">No {filter === 'resolved' ? 'resolved' : 'active'} anomalies in cold chain</p>
          </div>
        ) : (
          displayed.map((alert) => {
            const Icon = TYPE_ICONS[alert.type] ?? AlertTriangle;
            const styles = SEVERITY_STYLES[alert.severity];

            return (
              <div key={alert.id} className={`rounded-xl border p-3.5 ${styles.bg} ${styles.border}`}>
                <div className="flex items-start gap-2.5 mb-2">
                  <div className={`w-6 h-6 rounded-lg flex items-center justify-center flex-shrink-0 ${alert.resolved ? 'bg-muted' : styles.bg}`}>
                    <Icon size={13} className={alert.resolved ? 'text-muted-foreground' : styles.icon} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-0.5">
                      <span className={styles.badge}>{alert.type}</span>
                      {alert.resolved && <span className="badge-active text-xs">Resolved</span>}
                    </div>
                    <p className="text-xs font-bold text-foreground leading-tight">{alert.message}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">{alert.node} · {alert.nodeId}</p>
                  </div>
                </div>

                <p className="text-xs text-muted-foreground mb-2">{alert.detail}</p>

                {alert.affectedBatches.length > 0 && (
                  <div className="mb-2">
                    <p className="text-xs text-muted-foreground mb-1">Affected batches:</p>
                    <div className="flex flex-wrap gap-1">
                      {alert.affectedBatches.map((b) => (
                        <span key={`affected-${alert.id}-${b}`} className="font-mono text-xs px-1.5 py-0.5 bg-card rounded border border-border text-foreground">
                          {b}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {!alert.resolved && (
                  <div className="flex gap-2 mt-2">
                    <button
                      onClick={() => handleAcknowledge(alert)}
                      className="flex-1 text-xs font-semibold py-1.5 px-3 rounded-lg border border-border bg-card hover:bg-muted transition-colors text-foreground"
                    >
                      Acknowledge
                    </button>
                    <button
                      onClick={() => toast.info(`Escalation sent for ${alert.node}`, { duration: 3000 })}
                      className="text-xs font-semibold py-1.5 px-3 rounded-lg bg-danger text-white hover:opacity-90 transition-opacity"
                    >
                      Escalate
                    </button>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>

      {/* Summary footer */}
      <div className="mt-4 pt-3 border-t border-border">
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span>Last scan: 15:12:31 UTC</span>
          <button
            className="text-primary font-semibold hover:text-primary-dark transition-colors"
            onClick={() => toast.info('Alert history export — connect to GET /reports/export', { duration: 2000 })}
          >
            Export log →
          </button>
        </div>
      </div>
    </div>
  );
}