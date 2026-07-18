'use client';

import React, { useState } from 'react';
import { Zap, Thermometer, Droplets, WifiOff, Battery, X } from 'lucide-react';
import { toast } from 'sonner';
import Icon from '@/components/ui/AppIcon';


export default function ColdChainSimControls() {
  const [visible, setVisible] = useState(true);
  const [loading, setLoading] = useState<string | null>(null);

  if (!visible) return null;

  const simulate = async (id: string, msg: string) => {
    setLoading(id);
    // Backend integration: POST /simulation/trigger → injects synthetic sensor event
    await new Promise((r) => setTimeout(r, 1100));
    setLoading(null);
    toast.warning(msg, { duration: 5000, icon: '⚡', description: 'Synthetic event injected — refresh node grid to see update' });
  };

  const SIMS = [
    {
      id: 'sim-cc-temp',
      label: 'Temp Spike +3°C',
      icon: Thermometer,
      color: 'border-danger/40 text-danger hover:bg-danger-bg',
      msg: 'Temperature spike simulated on ICU Cold Storage A — reading jumped to 11.4°C',
    },
    {
      id: 'sim-cc-hum',
      label: 'Humidity Surge',
      icon: Droplets,
      color: 'border-warning/40 text-warning-foreground hover:bg-warning-bg',
      msg: 'Humidity surge simulated on Warehouse Cold Zone — 78% RH detected',
    },
    {
      id: 'sim-cc-offline',
      label: 'Node Offline',
      icon: WifiOff,
      color: 'border-muted-foreground/40 text-muted-foreground hover:bg-muted',
      msg: 'Node ESP32-F6H3 (HealthFirst Fridge) went offline — connectivity lost',
    },
    {
      id: 'sim-cc-battery',
      label: 'Battery Critical',
      icon: Battery,
      color: 'border-warning/40 text-warning-foreground hover:bg-warning-bg',
      msg: 'Battery critical on NGO Clinic Ambient — 8% remaining, replace immediately',
    },
  ];

  return (
    <div className="mb-5 flex items-center gap-3 bg-card border border-accent/30 rounded-xl px-4 py-3">
      <div className="flex items-center gap-2 flex-shrink-0">
        <div className="w-6 h-6 rounded-md bg-accent/15 flex items-center justify-center">
          <Zap size={13} className="text-warning-foreground" />
        </div>
        <span className="text-xs font-bold text-warning-foreground">COLD CHAIN SIM</span>
      </div>
      <div className="flex-1 flex items-center gap-2 flex-wrap">
        {SIMS.map((sim) => {
          const Icon = sim.icon;
          return (
            <button
              key={sim.id}
              onClick={() => simulate(sim.id, sim.msg)}
              disabled={!!loading}
              className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold border transition-colors duration-150 scale-press disabled:opacity-50 ${sim.color}`}
            >
              <Icon size={11} />
              {sim.label}
            </button>
          );
        })}
      </div>
      <button
        onClick={() => setVisible(false)}
        className="p-1 rounded-md hover:bg-muted text-muted-foreground transition-colors flex-shrink-0"
        title="Hide simulation controls"
      >
        <X size={14} />
      </button>
    </div>
  );
}