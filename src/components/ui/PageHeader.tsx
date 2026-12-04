import React from 'react';

export interface PageHeaderProps {
  title: string;
  subline?: string;
  kicker?: string;
  kickerColorClass?: string;
  count?: number | string;
  actions?: React.ReactNode;
  isAdmin?: boolean;
}

export function PageHeader({
  title,
  subline,
  kicker,
  kickerColorClass = 'text-secondary dark:text-secondary-dark',
  count,
  actions,
  isAdmin = false,
}: PageHeaderProps) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div className="flex flex-col gap-1.5">
        {kicker && (
          <span
            className={`text-[13px] font-semibold uppercase tracking-[0.06em] ${kickerColorClass}`}
          >
            {kicker}
          </span>
        )}
        <h1
          className={`font-display font-bold tracking-[-0.03em] leading-[1.05] text-ink dark:text-ground ${
            isAdmin
              ? 'text-[30px] md:text-[44px]'
              : 'text-[32px] md:text-[48px]'
          }`}
        >
          {title}
          {count !== undefined && (
            <span className="ml-2.5 text-[22px] md:text-[28px] text-secondary dark:text-secondary-dark font-bold">
              {count}
            </span>
          )}
        </h1>
        {subline && (
          <p className="text-[15px] md:text-[16px] text-secondary dark:text-secondary-dark max-w-[680px] leading-[1.5]">
            {subline}
          </p>
        )}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
    </div>
  );
}

export default PageHeader;
