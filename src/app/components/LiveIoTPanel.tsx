'use client';

import React, { useState } from 'react';
import { Thermometer, Droplets, ChevronRight, Radio, Battery } from 'lucide-react';

// Backend integration: GET /sensor/live → returns live readings per node
const LIVE_NODES = [
  {
    id: 'node-icu-01',
    name: 'ICU Cold Storage',
    esp32Id: 'ESP32-A1F3',
    location: 'Ward 4B · ICU',
    temperature: 4.2,
    humidity: 38,
    battery: 87,
    status: 'normal' as const,
    lastScan: '2m ago',
    lastRfid: 'BATCH-INS-2847',
    firmware: 'v2.4.1',
  },
  {
    id: 'node-icu-02',
    name: 'ICU Vaccine Fridge',
    esp32Id: 'ESP32-B2E7',
    location: 'Ward 4B · Pharmacy',
    temperature: 9.1,
    humidity: 55,
    battery: 62,
    status: 'critical' as const,
    lastScan: '8m ago',
    lastRfid: 'BATCH-VAC-1093',
    firmware: 'v2.4.1',
  },
  {
    id: 'node-pharm-01',
    name: 'Pharmacy Ambient',
    esp32Id: 'ESP32-C3D9',
    location: 'Ground Floor · Pharmacy',
    temperature: 22.8,
    humidity: 48,
    battery: 91,
    status: 'normal' as const,
    lastScan: '1m ago',
    lastRfid: 'BATCH-PAR-5521',
    firmware: 'v2.3.8',
  },
];

const STATUS_CONFIG = {
  normal: {
    label: 'Normal',
    dot: 'bg-success pulse-live',
    ring: 'border-success/30',
    badge: 'badge-active',
    ledColor: 'bg-success',
  },
  warning: {
    label: 'Warning',
    dot: 'bg-warning pulse-warning',
    ring: 'border-warning/40',
    badge: 'badge-warning',
    ledColor: 'bg-warning',
  },
  critical: {
    label: 'Critical',
    dot: 'bg-danger',
    ring: 'border-danger/40',
    badge: 'badge-danger',
    ledColor: 'bg-danger',
  },
  offline: {
    label: 'Offline',
    dot: 'bg-muted-foreground',
    ring: 'border-border',
    badge: 'badge-muted',
    ledColor: 'bg-muted-foreground',
  },
};

export default function LiveIoTPanel() {
  const [selectedNode, setSelectedNode] = useState<string | null>(null);

  return (
    <div className="card p-5">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Radio size={16} className="text-primary" />
          <h2 className="text-base font-semibold text-foreground">Live IoT Telemetry</h2>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-success pulse-live inline-block" />
          <span className="text-xs text-success-foreground font-semibold">3 nodes live</span>
        </div>
      </div>

      <div className="space-y-3">
        {LIVE_NODES.map((node) => {
          const cfg = STATUS_CONFIG[node.status];
          const isCritical = node.status === 'critical';
          const isSelected = selectedNode === node.id;

          return (
            <div
              key={node.id}
              onClick={() => setSelectedNode(isSelected ? null : node.id)}
              className={`rounded-lg border p-3 cursor-pointer transition-all duration-150 node-card-hover ${
                isCritical ? 'bg-danger-bg border-danger/30' : 'bg-muted/40 border-border'
              } ${isSelected ? 'ring-2 ring-primary/30' : ''}`}
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2 min-w-0">
                  {/* RGB LED indicator */}
                  <div className={`w-3 h-3 rounded-full flex-shrink-0 ${cfg.ledColor} ${node.status === 'normal' ? 'pulse-live' : node.status === 'critical' ? 'animate-pulse' : ''}`} />
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-foreground truncate">{node.name}</p>
                    <p className="text-xs text-muted-foreground truncate">{node.location}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  <span className={cfg.badge}>{cfg.label}</span>
                  <ChevronRight size={14} className={`text-muted-foreground transition-transform duration-150 ${isSelected ? 'rotate-90' : ''}`} />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2">
                <div className="flex items-center gap-1">
                  <Thermometer size={13} className={isCritical ? 'text-danger' : 'text-primary'} />
                  <span className={`text-sm font-bold tabular-nums ${isCritical ? 'text-danger' : 'text-foreground'}`}>
                    {node.temperature}°C
                  </span>
                </div>
                <div className="flex items-center gap-1">
                  <Droplets size={13} className="text-info" />
                  <span className="text-sm font-bold tabular-nums text-foreground">{node.humidity}%</span>
                </div>
                <div className="flex items-center gap-1">
                  <Battery size={13} className={node.battery < 70 ? 'text-warning' : 'text-muted-foreground'} />
                  <span className="text-xs font-semibold tabular-nums text-muted-foreground">{node.battery}%</span>
                </div>
              </div>

              {isSelected && (
                <div className="mt-3 pt-3 border-t border-border fade-in space-y-1.5">
                  <div className="flex justify-between text-xs">
                    <span className="text-muted-foreground">ESP32 ID</span>
                    <span className="font-mono font-semibold text-foreground">{node.esp32Id}</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-muted-foreground">Last RFID Scan</span>
                    <span className="font-mono font-semibold text-foreground">{node.lastRfid}</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-muted-foreground">Scanned</span>
                    <span className="text-foreground font-medium">{node.lastScan}</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-muted-foreground">Firmware</span>
                    <span className="font-mono text-muted-foreground">{node.firmware}</span>
                  </div>
                  {isCritical && (
                    <div className="mt-2 px-2.5 py-1.5 bg-danger-bg border border-danger/20 rounded-md">
                      <p className="text-xs text-danger font-semibold">⚠ Temperature exceeds safe range (2–8°C). Immediate action required.</p>
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <button className="mt-3 w-full text-xs font-semibold text-primary hover:text-primary-dark text-center py-2 hover:bg-primary/5 rounded-lg transition-colors">
        View all 6 nodes →
      </button>
    </div>
  );
}