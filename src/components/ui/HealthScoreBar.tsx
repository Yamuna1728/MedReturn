import React from 'react';

interface HealthScoreBarProps {
  score: number;
  showLabel?: boolean;
  size?: 'sm' | 'md';
}

function getHealthColor(score: number): string {
  if (score >= 80) return 'bg-success';
  if (score >= 60) return 'bg-warning';
  if (score >= 40) return 'bg-accent';
  return 'bg-danger';
}

function getHealthLabel(score: number): string {
  if (score >= 80) return 'Excellent';
  if (score >= 60) return 'Good';
  if (score >= 40) return 'Fair';
  return 'Critical';
}

export default function HealthScoreBar({ score, showLabel = true, size = 'md' }: HealthScoreBarProps) {
  const colorClass = getHealthColor(score);
  const label = getHealthLabel(score);
  const barHeight = size === 'sm' ? 'h-1.5' : 'h-2';

  return (
    <div className="flex items-center gap-2 min-w-0">
      <div className={`flex-1 bg-muted rounded-full ${barHeight} overflow-hidden min-w-[40px]`}>
        <div
          className={`${barHeight} rounded-full health-bar-fill ${colorClass}`}
          style={{ width: `${Math.min(100, Math.max(0, score))}%` }}
        />
      </div>
      {showLabel && (
        <span className="text-xs font-semibold tabular-nums text-foreground w-8 flex-shrink-0">{score}</span>
      )}
    </div>
  );
}