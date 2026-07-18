'use client';

import React, { useState } from 'react';
import { Thermometer, Droplets, Battery, Wifi, Radio, ChevronDown, ChevronUp } from 'lucide-react';

// Backend integration: GET /sensor/live → returns all active storage nodes with latest readings
const NODES = [
  {
    id: 'node-icu-cold-01',
    name: 'ICU Cold Storage A',
    esp32Id: 'ESP32-A1F3',
    location: 'Ward 4B · ICU',
    orgName: 'Apollo City Hospital',
    temperature: 4.2,
    humidity: 38,
    battery: 87,
    weight: 12.4,
    status: 'normal' as const,
    lastSeen: '2026-07-18 15:12:31',
    lastRfid: 'BATCH-INS-2847',
    firmware: 'v2.4.1',
    tempMin: 2,
    tempMax: 8,
    humMax: 65,
    uptime: '14d 6h',
    signalStrength: -52,
    medicinesStored: 3,
  },
  {
    id: 'node-icu-vax-02',
    name: 'ICU Vaccine Fridge',
    esp32Id: 'ESP32-B2E7',
    location: 'Ward 4B · Pharmacy',
    orgName: 'Apollo City Hospital',
    temperature: 9.1,
    humidity: 55,
    battery: 62,
    weight: 8.7,
    status: 'critical' as const,
    lastSeen: '2026-07-18 15:04:17',
    lastRfid: 'BATCH-VAC-1093',
    firmware: 'v2.4.1',
    tempMin: 2,
    tempMax: 8,
    humMax: 65,
    uptime: '9d 2h',
    signalStrength: -68,
    medicinesStored: 2,
  },
  {
    id: 'node-pharm-amb-01',
    name: 'Pharmacy Ambient Store',
    esp32Id: 'ESP32-C3D9',
    location: 'Ground Floor · Pharmacy',
    orgName: 'Apollo City Hospital',
    temperature: 22.8,
    humidity: 71,
    battery: 91,
    weight: 34.1,
    status: 'warning' as const,
    lastSeen: '2026-07-18 15:11:55',
    lastRfid: 'BATCH-PAR-5521',
    firmware: 'v2.3.8',
    tempMin: 15,
    tempMax: 30,
    humMax: 65,
    uptime: '22d 14h',
    signalStrength: -44,
    medicinesStored: 7,
  },
  {
    id: 'node-wh-cold-01',
    name: 'Warehouse Cold Zone',
    esp32Id: 'ESP32-D4F1',
    location: 'Bay C · Cold Storage',
    orgName: 'City Warehouse',
    temperature: 3.8,
    humidity: 42,
    battery: 78,
    weight: 89.2,
    status: 'normal' as const,
    lastSeen: '2026-07-18 15:12:08',
    lastRfid: 'BATCH-CEF-4489',
    firmware: 'v2.4.1',
    tempMin: 2,
    tempMax: 8,
    humMax: 65,
    uptime: '31d 0h',
    signalStrength: -57,
    medicinesStored: 9,
  },
  {
    id: 'node-ngo-amb-01',
    name: 'NGO Clinic Ambient',
    esp32Id: 'ESP32-E5G2',
    location: 'Main Hall · Dispensary',
    orgName: 'Sunrise NGO Clinic',
    temperature: 26.3,
    humidity: 58,
    battery: 44,
    weight: 18.6,
    status: 'normal' as const,
    lastSeen: '2026-07-18 15:10:44',
    lastRfid: 'BATCH-OND-7723',
    firmware: 'v2.3.5',
    tempMin: 15,
    tempMax: 30,
    humMax: 65,
    uptime: '7d 19h',
    signalStrength: -74,
    medicinesStored: 5,
  },
  {
    id: 'node-pharm-ref-01',
    name: 'HealthFirst Pharmacy Fridge',
    esp32Id: 'ESP32-F6H3',
    location: 'Dispensary · Refrigerator',
    orgName: 'HealthFirst Pharmacy',
    temperature: 5.6,
    humidity: 35,
    battery: 96,
    weight: 22.3,
    status: 'normal' as const,
    lastSeen: '2026-07-18 15:12:22',
    lastRfid: 'BATCH-MET-3301',
    firmware: 'v2.4.1',
    tempMin: 2,
    tempMax: 8,
    humMax: 65,
    uptime: '18d 11h',
    signalStrength: -39,
    medicinesStored: 4,
  },
];

const STATUS_CONFIG = {
  normal: {
    ledClass: 'bg-success',
    pulsing: 'pulse-live',
    badgeClass: 'badge-active',
    label: 'Normal',
    cardBorder: 'border-border',
    cardBg: 'bg-card',
  },
  warning: {
    ledClass: 'bg-warning',
    pulsing: 'pulse-warning',
    badgeClass: 'badge-warning',
    label: 'Warning',
    cardBorder: 'border-warning/40',
    cardBg: 'bg-warning-bg',
  },
  critical: {
    ledClass: 'bg-danger',
    pulsing: 'animate-pulse',
    badgeClass: 'badge-danger',
    label: 'Critical',
    cardBorder: 'border-danger/40',
    cardBg: 'bg-danger-bg',
  },
  offline: {
    ledClass: 'bg-muted-foreground',
    pulsing: '',
    badgeClass: 'badge-muted',
    label: 'Offline',
    cardBorder: 'border-border',
    cardBg: 'bg-muted/30',
  },
};

function getBatteryColor(pct: number): string {
  if (pct >= 70) return 'text-success-foreground';
  if (pct >= 40) return 'text-warning-foreground';
  return 'text-danger';
}

function getSignalLabel(dbm: number): string {
  if (dbm >= -50) return 'Excellent';
  if (dbm >= -60) return 'Good';
  if (dbm >= -70) return 'Fair';
  return 'Weak';
}

export default function NodeGrid() {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [selectedNodeId, setSelectedNodeId] = useState<string>('node-icu-vax-02');

  return (
    <div className="card p-5">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Radio size={16} className="text-primary" />
          <h2 className="text-base font-semibold text-foreground">Storage Node Status</h2>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-success pulse-live inline-block" />
          <span className="text-xs font-semibold text-success-foreground">Live · Updated 15:12</span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {NODES.map((node) => {
          const cfg = STATUS_CONFIG[node.status];
          const isExpanded = expandedId === node.id;
          const isSelected = selectedNodeId === node.id;
          const tempBreached = node.temperature > node.tempMax || node.temperature < node.tempMin;
          const humBreached = node.humidity > node.humMax;

          return (
            <div
              key={node.id}
              className={`rounded-xl border p-4 cursor-pointer transition-all duration-150 node-card-hover ${cfg.cardBg} ${cfg.cardBorder} ${isSelected ? 'ring-2 ring-primary/40' : ''}`}
              onClick={() => {
                setSelectedNodeId(node.id);
                setExpandedId(isExpanded ? null : node.id);
              }}
            >
              {/* Node header */}
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-2 min-w-0">
                  {/* RGB LED */}
                  <div className={`w-3.5 h-3.5 rounded-full flex-shrink-0 ${cfg.ledClass} ${cfg.pulsing}`} />
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-foreground leading-tight truncate">{node.name}</p>
                    <p className="text-xs text-muted-foreground truncate">{node.location}</p>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-1 flex-shrink-0 ml-2">
                  <span className={cfg.badgeClass}>{cfg.label}</span>
                  {isSelected && <span className="text-xs text-primary font-semibold">Selected</span>}
                </div>
              </div>

              {/* Primary readings */}
              <div className="grid grid-cols-2 gap-2 mb-2">
                <div className={`flex items-center gap-1.5 px-2.5 py-2 rounded-lg ${tempBreached ? 'bg-danger-bg border border-danger/20' : 'bg-muted/60'}`}>
                  <Thermometer size={14} className={tempBreached ? 'text-danger' : 'text-primary'} />
                  <div>
                    <p className={`text-base font-bold tabular-nums leading-none ${tempBreached ? 'text-danger' : 'text-foreground'}`}>
                      {node.temperature}°C
                    </p>
                    <p className="text-xs text-muted-foreground">{node.tempMin}–{node.tempMax}°C</p>
                  </div>
                </div>
                <div className={`flex items-center gap-1.5 px-2.5 py-2 rounded-lg ${humBreached ? 'bg-warning-bg border border-warning/20' : 'bg-muted/60'}`}>
                  <Droplets size={14} className={humBreached ? 'text-warning-foreground' : 'text-info'} />
                  <div>
                    <p className={`text-base font-bold tabular-nums leading-none ${humBreached ? 'text-warning-foreground' : 'text-foreground'}`}>
                      {node.humidity}%
                    </p>
                    <p className="text-xs text-muted-foreground">max {node.humMax}%</p>
                  </div>
                </div>
              </div>

              {/* Secondary readings */}
              <div className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-1">
                  <Battery size={12} className={getBatteryColor(node.battery)} />
                  <span className={`font-semibold tabular-nums ${getBatteryColor(node.battery)}`}>{node.battery}%</span>
                </div>
                <div className="flex items-center gap-1">
                  <Wifi size={12} className="text-muted-foreground" />
                  <span className="text-muted-foreground">{getSignalLabel(node.signalStrength)}</span>
                </div>
                <div className="flex items-center gap-1">
                  <span className="text-muted-foreground">{node.medicinesStored} items</span>
                </div>
                <button className="text-muted-foreground hover:text-foreground transition-colors">
                  {isExpanded ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
                </button>
              </div>

              {/* Expanded details */}
              {isExpanded && (
                <div className="mt-3 pt-3 border-t border-border space-y-1.5 fade-in">
                  <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 text-xs">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">ESP32 ID</span>
                      <span className="font-mono font-semibold text-foreground">{node.esp32Id}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Firmware</span>
                      <span className="font-mono text-foreground">{node.firmware}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Uptime</span>
                      <span className="font-semibold text-foreground">{node.uptime}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Signal</span>
                      <span className="font-semibold text-foreground">{node.signalStrength} dBm</span>
                    </div>
                    <div className="flex justify-between col-span-2">
                      <span className="text-muted-foreground">Last RFID</span>
                      <span className="font-mono font-semibold text-foreground">{node.lastRfid}</span>
                    </div>
                    <div className="flex justify-between col-span-2">
                      <span className="text-muted-foreground">Organization</span>
                      <span className="font-semibold text-foreground">{node.orgName}</span>
                    </div>
                  </div>
                  {node.status === 'critical' && (
                    <div className="mt-2 px-3 py-2 bg-danger-bg border border-danger/20 rounded-lg">
                      <p className="text-xs text-danger font-semibold">
                        ⚠ Temp {node.temperature}°C exceeds safe range ({node.tempMin}–{node.tempMax}°C). Cold chain integrity at risk — relocate medicines immediately.
                      </p>
                    </div>
                  )}
                  {node.status === 'warning' && (
                    <div className="mt-2 px-3 py-2 bg-warning-bg border border-warning/20 rounded-lg">
                      <p className="text-xs text-warning-foreground font-semibold">
                        ⚡ Humidity {node.humidity}% exceeds max {node.humMax}%. Check ventilation and dehumidifier.
                      </p>
                    </div>
                  )}
                  {node.battery < 50 && (
                    <div className="px-3 py-2 bg-warning-bg border border-warning/20 rounded-lg">
                      <p className="text-xs text-warning-foreground font-semibold">
                        🔋 Battery low ({node.battery}%) — schedule replacement within 48 hours.
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}