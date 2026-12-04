import React from 'react';

export interface RouteStopProps {
  index: number;
  title: string;
  subtitle: string;
  meta: string;
  progress: number; // 0..100
  status: 'done' | 'current' | 'upcoming';
  side?: 'left' | 'right';
  onClick?: () => void;
}

export function RouteStop({
  index,
  title,
  subtitle,
  meta,
  progress,
  status,
  side = 'left',
  onClick,
}: RouteStopProps) {
  const nodeClass =
    status === 'done'
      ? 'bg-mint-ink text-surface dark:bg-mint-ink-dark dark:text-ink'
      : status === 'current'
        ? 'bg-surface text-mint-ink border-4 border-mint-ink dark:bg-surface-dark dark:text-mint-ink-dark dark:border-mint-ink-dark'
        : 'bg-ground text-secondary border-[3px] border-[#9ED9B6] dark:bg-surface-dark dark:text-secondary-dark dark:border-mint-dark';

  const cardClass =
    status === 'current'
      ? 'bg-mint border-2 border-mint-ink dark:bg-mint-dark dark:border-mint-ink-dark'
      : 'bg-surface border-2 border-transparent dark:bg-surface-dark';

  const card = (
    <button
      type="button"
      onClick={onClick}
      className={`w-full max-w-[420px] text-left rounded-card-sm p-5 flex flex-col gap-2 transition-colors walrus-focus ${cardClass}`}
    >
      <span className="self-start text-[12px] font-semibold px-2.5 py-1 rounded-full bg-surface text-mint-ink whitespace-nowrap dark:bg-surface-dark dark:text-mint-ink-dark">
        {meta}
      </span>
      <span className="font-display text-[22px] font-bold tracking-[-0.03em] text-ink dark:text-ground">
        {title}
      </span>
      <span className="text-[13px] text-secondary dark:text-secondary-dark">{subtitle}</span>
      <div className="flex items-center gap-2.5 pt-1">
        <span className="flex-1 h-1.5 rounded-full bg-surface/90 overflow-hidden dark:bg-line-dark">
          <span
            className="block h-full rounded-full bg-walrus-green"
            style={{ width: `${Math.max(0, Math.min(100, progress))}%` }}
          />
        </span>
        <b className="text-[13px] font-semibold text-ink dark:text-ground tabular-nums">
          {status === 'done'
            ? '100% · Review'
            : status === 'current'
              ? `${progress}% · Continue`
              : 'Start'}
        </b>
      </div>
    </button>
  );

  return (
    <div className="relative grid grid-cols-[44px_1fr] md:grid-cols-[1fr_44px_1fr] items-center gap-4 md:gap-8">
      <div className="hidden md:flex justify-end">{side === 'left' ? card : null}</div>

      <div className="flex justify-center relative z-10">
        <span
          className={`font-display w-11 h-11 rounded-full flex items-center justify-center text-[18px] font-bold shrink-0 ${nodeClass}`}
        >
          {status === 'done' ? '✓' : index}
        </span>
      </div>

      <div className="flex justify-start md:hidden">{card}</div>
      <div className="hidden md:flex justify-start">{side === 'right' ? card : null}</div>
    </div>
  );
}

export default RouteStop;
