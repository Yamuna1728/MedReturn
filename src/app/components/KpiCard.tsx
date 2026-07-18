'use client';

import React from 'react';
import { Package, Clock, Thermometer, Truck, TrendingUp, TrendingDown, Minus } from 'lucide-react';
import Icon from '@/components/ui/AppIcon';


type KpiVariant = 'default' | 'warning' | 'danger' | 'info';
type ChangeType = 'positive' | 'negative' | 'neutral';

interface KpiCardProps {
  id: string;
  title: string;
  value: string;
  change: string;
  changeType: ChangeType;
  icon: string;
  subtitle: string;
  variant: KpiVariant;
  colSpan?: number;
}

const ICONS: Record<string, React.ElementType> = {
  package: Package,
  clock: Clock,
  thermometer: Thermometer,
  truck: Truck,
};

const VARIANT_STYLES: Record<KpiVariant, { card: string; iconBg: string; iconColor: string; valuColor: string }> = {
  default: {
    card: 'bg-card border-border',
    iconBg: 'bg-primary/10',
    iconColor: 'text-primary',
    valuColor: 'text-foreground',
  },
  warning: {
    card: 'bg-warning-bg border-warning/30',
    iconBg: 'bg-warning/15',
    iconColor: 'text-warning-foreground',
    valuColor: 'text-warning-foreground',
  },
  danger: {
    card: 'bg-danger-bg border-danger/30',
    iconBg: 'bg-danger/15',
    iconColor: 'text-danger',
    valuColor: 'text-danger',
  },
  info: {
    card: 'bg-info-bg border-info/30',
    iconBg: 'bg-info/15',
    iconColor: 'text-info',
    valuColor: 'text-info-foreground',
  },
};

const CHANGE_ICONS: Record<ChangeType, React.ElementType> = {
  positive: TrendingUp,
  negative: TrendingDown,
  neutral: Minus,
};

const CHANGE_COLORS: Record<ChangeType, string> = {
  positive: 'text-success',
  negative: 'text-danger',
  neutral: 'text-muted-foreground',
};

export default function KpiCard({ title, value, change, changeType, icon, subtitle, variant }: KpiCardProps) {
  const styles = VARIANT_STYLES[variant];
  const Icon = ICONS[icon] || Package;
  const ChangeIcon = CHANGE_ICONS[changeType];

  return (
    <div className={`rounded-xl border p-5 shadow-card hover:shadow-card-hover transition-shadow duration-200 ${styles.card}`}>
      <div className="flex items-start justify-between mb-3">
        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">{title}</p>
        <div className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 ${styles.iconBg}`}>
          <Icon size={18} className={styles.iconColor} />
        </div>
      </div>

      <p className={`text-3xl font-bold tabular-nums leading-none mb-1.5 ${styles.valuColor}`}>{value}</p>

      <div className="flex items-center gap-1 mb-1">
        <ChangeIcon size={12} className={CHANGE_COLORS[changeType]} />
        <p className={`text-xs font-medium ${CHANGE_COLORS[changeType]}`}>{change}</p>
      </div>

      <p className="text-xs text-muted-foreground">{subtitle}</p>
    </div>
  );
}
