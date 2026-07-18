'use client';

import React from 'react';
import { X, Package, QrCode, Thermometer, Activity, ArrowRight, AlertTriangle, CheckCircle,  } from 'lucide-react';
import HealthScoreBar from '@/components/ui/HealthScoreBar';
import StatusBadge from '@/components/ui/StatusBadge';
import { toast } from 'sonner';
import Icon from '@/components/ui/AppIcon';


interface BatchDetailDrawerProps {
  batch: {
    id: string;
    batchId: string;
    medicine: string;
    brandName: string;
    manufacturer: string;
    category: string;
    expiryDate: string;
    daysRemaining: number;
    quantity: number;
    unit: string;
    healthScore: number;
    storageTemp: string;
    rfidTag: string;
    qrCode: string;
    status: string;
    facility: string;
    coldChain: boolean;
    manufactureDate: string;
  };
  onClose: () => void;
}

// Mock lifecycle events for the selected batch
const LIFECYCLE_EVENTS = [
  { id: 'lc-1', action: 'IN', description: 'Received from Sanofi India', user: 'Priya Sharma', timestamp: '2024-07-22 09:14', quantity: 200, type: 'in' },
  { id: 'lc-2', action: 'TRANSFER', description: 'Partial transfer to ICU Pharmacy', user: 'Rajesh Kumar', timestamp: '2025-03-10 14:32', quantity: -80, type: 'transfer' },
  { id: 'lc-3', action: 'CONSUMED', description: 'ICU patient consumption', user: 'System', timestamp: '2026-06-01 08:00', quantity: -40, type: 'consumed' },
  { id: 'lc-4', action: 'SCAN', description: 'RFID scan — inventory audit', user: 'Anita Desai', timestamp: '2026-07-15 11:20', quantity: 0, type: 'scan' },
];

const EVENT_STYLES: Record<string, { color: string; bg: string; icon: React.ElementType }> = {
  in: { color: 'text-success-foreground', bg: 'bg-success-bg', icon: CheckCircle },
  transfer: { color: 'text-info-foreground', bg: 'bg-info-bg', icon: ArrowRight },
  consumed: { color: 'text-muted-foreground', bg: 'bg-muted', icon: Activity },
  scan: { color: 'text-primary', bg: 'bg-primary/8', icon: QrCode },
};

export default function BatchDetailDrawer({ batch, onClose }: BatchDetailDrawerProps) {
  const statusMap: Record<string, { variant: 'active' | 'warning' | 'danger' | 'info' | 'muted'; label: string }> = {
    active: { variant: 'active', label: 'Active' },
    expiring: { variant: 'warning', label: 'Expiring' },
    critical: { variant: 'danger', label: 'Critical' },
    transferred: { variant: 'info', label: 'Transferred' },
    discarded: { variant: 'muted', label: 'Discarded' },
  };

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-foreground/20 z-40 fade-in"
        onClick={onClose}
      />

      {/* Drawer */}
      <div className="fixed right-0 top-0 h-full w-full max-w-md bg-card border-l border-border shadow-modal z-50 flex flex-col slide-up overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-border flex-shrink-0">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
              <Package size={16} className="text-primary" />
            </div>
            <div>
              <p className="text-sm font-bold text-foreground">Batch Detail</p>
              <p className="font-mono text-xs text-muted-foreground">{batch.batchId}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-muted text-muted-foreground hover:text-foreground transition-colors scale-press"
            aria-label="Close batch details"
          >
            <X size={16} />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto scrollbar-thin px-5 py-4 space-y-5">
          {/* Medicine Info */}
          <div>
            <p className="label-base mb-2">Medicine Information</p>
            <div className="bg-muted/40 rounded-xl p-4 space-y-2.5">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-base font-bold text-foreground">{batch.medicine}</p>
                  <p className="text-sm text-muted-foreground">{batch.brandName} · {batch.manufacturer}</p>
                </div>
                <StatusBadge variant={statusMap[batch.status]?.variant ?? 'muted'} label={statusMap[batch.status]?.label ?? batch.status} dot />
              </div>
              <div className="grid grid-cols-2 gap-2 pt-2 border-t border-border">
                <div>
                  <p className="text-xs text-muted-foreground">Category</p>
                  <p className="text-sm font-semibold text-foreground">{batch.category}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Facility</p>
                  <p className="text-sm font-semibold text-foreground">{batch.facility}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Manufacture Date</p>
                  <p className="text-sm font-semibold text-foreground tabular-nums">{batch.manufactureDate}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Expiry Date</p>
                  <p className={`text-sm font-bold tabular-nums ${batch.daysRemaining <= 7 ? 'text-danger' : batch.daysRemaining <= 30 ? 'text-warning-foreground' : 'text-foreground'}`}>
                    {batch.expiryDate}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Health Score */}
          <div>
            <p className="label-base mb-2">Medicine Health Score</p>
            <div className="bg-muted/40 rounded-xl p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-muted-foreground">Composite Score</span>
                <span className={`text-2xl font-bold tabular-nums ${batch.healthScore >= 80 ? 'text-success-foreground' : batch.healthScore >= 60 ? 'text-warning-foreground' : batch.healthScore >= 40 ? 'text-accent' : 'text-danger'}`}>
                  {batch.healthScore}/100
                </span>
              </div>
              <HealthScoreBar score={batch.healthScore} showLabel={false} />
              <div className="grid grid-cols-3 gap-2 mt-3 text-center">
                <div className="bg-card rounded-lg p-2">
                  <p className="text-xs text-muted-foreground">Shelf Life</p>
                  <p className="text-sm font-bold text-foreground tabular-nums">{batch.daysRemaining}d</p>
                </div>
                <div className="bg-card rounded-lg p-2">
                  <p className="text-xs text-muted-foreground">Qty Left</p>
                  <p className="text-sm font-bold text-foreground tabular-nums">{batch.quantity}</p>
                </div>
                <div className="bg-card rounded-lg p-2">
                  <p className="text-xs text-muted-foreground">Cold Chain</p>
                  <p className="text-sm font-bold text-foreground">{batch.coldChain ? '✓ Yes' : '— No'}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Storage & Tracking */}
          <div>
            <p className="label-base mb-2">Storage & Tracking</p>
            <div className="space-y-2">
              <div className="flex items-center justify-between p-3 bg-muted/40 rounded-lg">
                <div className="flex items-center gap-2">
                  <Thermometer size={14} className="text-primary" />
                  <span className="text-xs font-medium text-muted-foreground">Storage Temperature</span>
                </div>
                <span className="font-mono text-xs font-semibold text-foreground">{batch.storageTemp}</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-muted/40 rounded-lg">
                <div className="flex items-center gap-2">
                  <QrCode size={14} className="text-primary" />
                  <span className="text-xs font-medium text-muted-foreground">RFID Tag</span>
                </div>
                <span className="font-mono text-xs font-semibold text-foreground">{batch.rfidTag}</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-muted/40 rounded-lg">
                <div className="flex items-center gap-2">
                  <QrCode size={14} className="text-primary" />
                  <span className="text-xs font-medium text-muted-foreground">QR Code</span>
                </div>
                <span className="font-mono text-xs font-semibold text-foreground">{batch.qrCode}</span>
              </div>
            </div>
          </div>

          {/* Lifecycle History */}
          <div>
            <p className="label-base mb-2">Lifecycle History</p>
            <div className="space-y-2">
              {LIFECYCLE_EVENTS.map((event) => {
                const cfg = EVENT_STYLES[event.type];
                const Icon = cfg.icon;
                return (
                  <div key={event.id} className={`flex items-start gap-3 p-3 rounded-lg ${cfg.bg}`}>
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 ${cfg.bg} border border-border`}>
                      <Icon size={11} className={cfg.color} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <span className={`text-xs font-bold ${cfg.color}`}>{event.action}</span>
                        <span className="text-xs text-muted-foreground tabular-nums">{event.timestamp}</span>
                      </div>
                      <p className="text-xs text-foreground mt-0.5">{event.description}</p>
                      <p className="text-xs text-muted-foreground">by {event.user}</p>
                    </div>
                    {event.quantity !== 0 && (
                      <span className={`text-xs font-bold tabular-nums flex-shrink-0 ${event.quantity > 0 ? 'text-success-foreground' : 'text-danger'}`}>
                        {event.quantity > 0 ? '+' : ''}{event.quantity}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="px-5 py-4 border-t border-border flex gap-2 flex-shrink-0">
          <button
            onClick={() => { toast.success(`Redistribution search started for ${batch.batchId}`, { duration: 3000 }); onClose(); }}
            className="btn-primary flex-1 justify-center text-sm"
          >
            <ArrowRight size={14} />
            Find Redistribution
          </button>
          <button
            onClick={() => { toast.error(`Discard request for ${batch.batchId} — pending approval`, { duration: 3000 }); onClose(); }}
            className="btn-secondary text-sm px-3"
            title="Mark for discard — requires supervisor approval"
          >
            <AlertTriangle size={14} />
          </button>
        </div>
      </div>
    </>
  );
}