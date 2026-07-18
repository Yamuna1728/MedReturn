import React from 'react';

type BadgeVariant = 'active' | 'warning' | 'danger' | 'info' | 'muted' | 'success';

interface StatusBadgeProps {
  variant: BadgeVariant;
  label: string;
  dot?: boolean;
  className?: string;
}

const VARIANT_CLASSES: Record<BadgeVariant, string> = {
  active: 'badge-active',
  success: 'badge-active',
  warning: 'badge-warning',
  danger: 'badge-danger',
  info: 'badge-info',
  muted: 'badge-muted',
};

const DOT_COLORS: Record<BadgeVariant, string> = {
  active: 'bg-success',
  success: 'bg-success',
  warning: 'bg-warning',
  danger: 'bg-danger',
  info: 'bg-info',
  muted: 'bg-muted-foreground',
};

export default function StatusBadge({ variant, label, dot = false, className = '' }: StatusBadgeProps) {
  return (
    <span className={`${VARIANT_CLASSES[variant]} ${className}`}>
      {dot && (
        <span className={`w-1.5 h-1.5 rounded-full mr-1.5 inline-block ${DOT_COLORS[variant]}`} />
      )}
      {label}
    </span>
  );
}