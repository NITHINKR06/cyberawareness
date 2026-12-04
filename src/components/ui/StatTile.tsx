import React from 'react';

export interface StatTileProps {
  label: string;
  value: React.ReactNode;
  delta?: string;
  deltaTone?: 'up' | 'bad' | 'neutral';
  tone?: 'surface' | 'lilac' | 'peach';
  compact?: boolean;
  className?: string;
}

export function StatTile({
  label,
  value,
  delta,
  deltaTone = 'up',
  tone = 'surface',
  compact = false,
  className = '',
}: StatTileProps) {
  const bgClass =
    tone === 'lilac'
      ? 'bg-lilac dark:bg-lilac-dark'
      : tone === 'peach'
        ? 'bg-peach dark:bg-peach-dark'
        : 'bg-surface dark:bg-surface-dark';

  const deltaClass =
    deltaTone === 'bad'
      ? 'text-rose-ink dark:text-rose-ink-dark'
      : deltaTone === 'up'
        ? 'text-mint-ink dark:text-mint-ink-dark'
        : 'text-secondary dark:text-secondary-dark';

  return (
    <div
      className={`${bgClass} rounded-3xl p-5 md:p-6 flex flex-col gap-2.5 ${className}`}
    >
      <span
        className={`font-semibold uppercase tracking-[0.06em] text-secondary dark:text-secondary-dark ${
          compact ? 'text-[12px]' : 'text-[13px]'
        }`}
      >
        {label}
      </span>
      <span
        className={`font-display font-bold leading-none tracking-[-0.03em] text-ink dark:text-ground tabular-nums ${
          compact ? 'text-[28px]' : 'text-[36px] md:text-[40px]'
        }`}
      >
        {value}
      </span>
      {delta && <span className={`text-[13px] font-semibold ${deltaClass}`}>{delta}</span>}
    </div>
  );
}

export default StatTile;
