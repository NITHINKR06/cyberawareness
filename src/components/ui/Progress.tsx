import React from 'react';

export interface ProgressProps {
  variant?: 'bar' | 'thick' | 'segments' | 'days' | 'tiers';
  value?: number; // 0..100
  color?: string;
  segmentsTotal?: number;
  segmentsDone?: number;
  daysActive?: boolean[]; // length 7 M..S
  ariaLabel?: string;
}

const DAY_LABELS = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

export function Progress({
  variant = 'bar',
  value = 0,
  color = '#2FA866',
  segmentsTotal = 3,
  segmentsDone = 0,
  daysActive = [true, true, true, true, true, false, false],
  ariaLabel = 'Progress',
}: ProgressProps) {
  const clamped = Math.max(0, Math.min(100, value));

  if (variant === 'thick') {
    return (
      <div
        role="progressbar"
        aria-label={ariaLabel}
        aria-valuenow={clamped}
        aria-valuemin={0}
        aria-valuemax={100}
        className="h-3.5 rounded-full bg-ground overflow-hidden dark:bg-line-dark"
      >
        <div
          className="h-full rounded-full transition-all"
          style={{ width: `${clamped}%`, backgroundColor: color }}
        />
      </div>
    );
  }

  if (variant === 'segments') {
    return (
      <div className="flex flex-wrap items-center gap-1.5" aria-label={ariaLabel}>
        {Array.from({ length: segmentsTotal }).map((_, i) => (
          <span
            key={i}
            className="w-20 h-2 rounded-full"
            style={{ backgroundColor: i < segmentsDone ? color : '#DADDE2' }}
          />
        ))}
      </div>
    );
  }

  if (variant === 'days') {
    return (
      <div className="flex flex-wrap items-center gap-1.5" aria-label={ariaLabel}>
        {DAY_LABELS.map((d, i) => {
          const on = Boolean(daysActive[i]);
          return (
            <span
              key={i}
              className={`w-9 h-8 rounded-full flex items-center justify-center text-[12px] font-semibold ${
                on
                  ? 'bg-walrus-gold text-ink'
                  : 'bg-ground text-secondary dark:bg-line-dark dark:text-secondary-dark'
              }`}
            >
              {d}
            </span>
          );
        })}
      </div>
    );
  }

  if (variant === 'tiers') {
    const activeIndex = clamped < 40 ? 0 : clamped < 65 ? 1 : clamped < 85 ? 2 : 3;
    const widths = [40, 25, 20, 15];
    return (
      <div className="relative flex gap-1 w-full max-w-[420px]" aria-label={ariaLabel}>
        {widths.map((w, idx) => (
          <span
            key={idx}
            style={{ flex: w }}
            className={`h-3 rounded-full ${
              idx === activeIndex ? 'bg-lilac-ink dark:bg-lilac-ink-dark' : 'bg-[#C9BEF7] dark:bg-lilac-dark'
            }`}
          />
        ))}
        <span
          style={{ left: `clamp(0px, calc(${clamped}% - 12px), calc(100% - 24px))` }}
          className="absolute -top-1.5 w-6 h-6 rounded-full bg-surface border-4 border-ink box-border dark:bg-surface-dark dark:border-ground"
        />
      </div>
    );
  }

  return (
    <div
      role="progressbar"
      aria-label={ariaLabel}
      aria-valuenow={clamped}
      aria-valuemin={0}
      aria-valuemax={100}
      className="h-1.5 rounded-full bg-line overflow-hidden dark:bg-line-dark"
    >
      <div
        className="h-full rounded-full transition-all"
        style={{ width: `${clamped}%`, backgroundColor: color }}
      />
    </div>
  );
}

export default Progress;
