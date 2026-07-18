'use client';

import React, { useState } from 'react';
import { Brain, TrendingUp, TrendingDown, Minus, ArrowRight, AlertTriangle } from 'lucide-react';
import { toast } from 'sonner';

interface RiskItem {
  id: string;
  batchId: string;
  medicine: string;
  category: string;
  riskScore: number;
  daysRemaining: number;
  quantity: number;
  unit: string;
  facility: string;
  aiSummary: string;
  trend: 'rising' | 'stable' | 'falling';
}

interface Props {
  data: RiskItem[];
}

function getRiskColor(score: number): string {
  if (score >= 80) return 'text-danger';
  if (score >= 60) return 'text-warning-foreground';
  if (score >= 40) return 'text-info-foreground';
  return 'text-success-foreground';
}

function getRiskBg(score: number): string {
  if (score >= 80) return 'bg-danger';
  if (score >= 60) return 'bg-warning';
  if (score >= 40) return 'bg-info';
  return 'bg-success';
}

function getDaysBadge(days: number): string {
  if (days <= 7) return 'badge-danger';
  if (days <= 14) return 'badge-warning';
  if (days <= 30) return 'badge-info';
  return 'badge-muted';
}

const TREND_ICONS = {
  rising: TrendingUp,
  stable: Minus,
  falling: TrendingDown,
};

const TREND_COLORS = {
  rising: 'text-danger',
  stable: 'text-muted-foreground',
  falling: 'text-success',
};

export default function ExpiryRiskListClient({ data }: Props) {
  const [expandedId, setExpandedId] = useState<string | null>('risk-batch-ins2847');

  const handleRedistribute = (item: RiskItem) => {
    // Backend integration: POST /redistribution/search → find best destination
    toast.success(`Redistribution search initiated for ${item.medicine}`, {
      duration: 3000,
      description: `Finding best destination for ${item.quantity} ${item.unit}`,
    });
  };

  return (
    <div className="card p-5">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Brain size={16} className="text-primary" />
          <h2 className="text-base font-semibold text-foreground">AI Expiry Risk Intelligence</h2>
        </div>
        <div className="flex items-center gap-1.5 px-2.5 py-1 bg-primary/8 rounded-full">
          <Brain size={11} className="text-primary" />
          <span className="text-xs font-semibold text-primary">Random Forest · Updated 15:10</span>
        </div>
      </div>

      <div className="space-y-2">
        {data.map((item, idx) => {
          const TrendIcon = TREND_ICONS[item.trend];
          const isExpanded = expandedId === item.id;

          return (
            <div
              key={item.id}
              className={`rounded-lg border cursor-pointer transition-all duration-150 ${
                item.riskScore >= 80
                  ? 'border-danger/30 bg-danger-bg'
                  : item.riskScore >= 60
                  ? 'border-warning/30 bg-warning-bg' :'border-border bg-muted/30'
              } ${isExpanded ? 'ring-1 ring-primary/20' : ''}`}
              onClick={() => setExpandedId(isExpanded ? null : item.id)}
            >
              <div className="flex items-center gap-3 p-3">
                {/* Risk score circle */}
                <div className="relative w-10 h-10 flex-shrink-0">
                  <svg className="w-10 h-10 -rotate-90" viewBox="0 0 36 36">
                    <circle cx="18" cy="18" r="15.9" fill="none" stroke="var(--border)" strokeWidth="3" />
                    <circle
                      cx="18" cy="18" r="15.9" fill="none"
                      stroke={item.riskScore >= 80 ? 'var(--danger)' : item.riskScore >= 60 ? 'var(--warning)' : item.riskScore >= 40 ? 'var(--info)' : 'var(--success)'}
                      strokeWidth="3"
                      strokeDasharray={`${item.riskScore} ${100 - item.riskScore}`}
                      strokeLinecap="round"
                    />
                  </svg>
                  <span className={`absolute inset-0 flex items-center justify-center text-xs font-bold tabular-nums ${getRiskColor(item.riskScore)}`}>
                    {item.riskScore}
                  </span>
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <p className="text-sm font-semibold text-foreground truncate">{item.medicine}</p>
                    <TrendIcon size={12} className={`flex-shrink-0 ${TREND_COLORS[item.trend]}`} />
                  </div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className={`${getDaysBadge(item.daysRemaining)}`}>{item.daysRemaining}d left</span>
                    <span className="badge-muted">{item.category}</span>
                    <span className="text-xs text-muted-foreground">{item.quantity} {item.unit}</span>
                  </div>
                </div>

                <div className="flex-shrink-0 text-right">
                  <p className="text-xs text-muted-foreground truncate max-w-[100px]">{item.facility}</p>
                  <p className="font-mono text-xs text-muted-foreground">{item.batchId}</p>
                </div>
              </div>

              {isExpanded && (
                <div className="px-3 pb-3 border-t border-border/60 pt-2.5 fade-in">
                  <div className="flex items-start gap-1.5 mb-3">
                    <Brain size={12} className="text-primary flex-shrink-0 mt-0.5" />
                    <p className="text-xs text-foreground leading-relaxed">{item.aiSummary}</p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={(e) => { e.stopPropagation(); handleRedistribute(item); }}
                      className="btn-primary text-xs py-1.5 px-3"
                    >
                      <ArrowRight size={12} />
                      Find Redistribution
                    </button>
                    <button
                      onClick={(e) => { e.stopPropagation(); toast.info(`Alert set for ${item.medicine}`, { duration: 2000 }); }}
                      className="btn-secondary text-xs py-1.5 px-3"
                    >
                      <AlertTriangle size={12} />
                      Set Alert
                    </button>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-3 px-3 py-2.5 bg-primary/5 rounded-lg border border-primary/15">
        <p className="text-xs text-primary font-semibold">
          🤖 AI Summary: 3 insulin/vaccine batches require action within 5 days. Potential loss: ₹2.4L. Redistribution to 2 NGOs can save 89% of at-risk stock.
        </p>
      </div>
    </div>
  );
}