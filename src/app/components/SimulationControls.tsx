'use client';

import React, { useState } from 'react';
import { Zap, Thermometer, Package, AlertTriangle, Activity, X } from 'lucide-react';
import { toast } from 'sonner';
import Icon from '@/components/ui/AppIcon';


export default function SimulationControls() {
  const [visible, setVisible] = useState(true);
  const [simulating, setSimulating] = useState<string | null>(null);

  if (!visible) return null;

  const simulate = async (type: string, label: string, msg: string) => {
    setSimulating(type);
    // Backend integration: POST /simulation/trigger → triggers synthetic event
    await new Promise((r) => setTimeout(r, 1200));
    setSimulating(null);
    toast.warning(msg, { duration: 5000, icon: '⚡', description: 'Simulation event injected into demo data' });
  };

  const SIMULATIONS = [
    {
      id: 'sim-temp',
      label: 'Temp Spike',
      icon: Thermometer,
      color: 'border-danger/40 text-danger hover:bg-danger-bg',
      action: () => simulate('temp', 'Temp Spike', 'Temperature spike simulated on ICU-02 node — 11.4°C breach'),
    },
    {
      id: 'sim-shortage',
      label: 'Stock Shortage',
      icon: Package,
      color: 'border-warning/40 text-warning-foreground hover:bg-warning-bg',
      action: () => simulate('shortage', 'Stock Shortage', 'Stockout event simulated — Ondansetron 4mg at 0 units'),
    },
    {
      id: 'sim-recall',
      label: 'Recall Event',
      icon: AlertTriangle,
      color: 'border-danger/40 text-danger hover:bg-danger-bg',
      action: () => simulate('recall', 'Recall Event', 'Recall simulated for Batch BATCH-AMX-4412 — Amoxicillin 250mg'),
    },
    {
      id: 'sim-emergency',
      label: 'Emergency Req',
      icon: Activity,
      color: 'border-info/40 text-info-foreground hover:bg-info-bg',
      action: () => simulate('emergency', 'Emergency Req', 'Emergency exchange request from Sunrise NGO — 50 Insulin vials needed'),
    },
  ];

  return (
    <div className="mb-5 flex items-center gap-3 bg-card border border-accent/30 rounded-xl px-4 py-3">
      <div className="flex items-center gap-2 flex-shrink-0">
        <div className="w-6 h-6 rounded-md bg-accent/15 flex items-center justify-center">
          <Zap size={13} className="text-warning-foreground" />
        </div>
        <span className="text-xs font-bold text-warning-foreground">DEMO MODE</span>
      </div>
      <div className="flex-1 flex items-center gap-2 flex-wrap">
        {SIMULATIONS.map((sim) => {
          const Icon = sim.icon;
          const isLoading = simulating === sim.id.replace('sim-', '');
          return (
            <button
              key={sim.id}
              onClick={sim.action}
              disabled={!!simulating}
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