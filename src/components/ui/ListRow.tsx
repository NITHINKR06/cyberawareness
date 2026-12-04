import React from 'react';
import { Link } from 'react-router-dom';

export interface ListRowProps {
  leading?: React.ReactNode;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  trailing?: React.ReactNode;
  highlight?: boolean;
  to?: string;
  onClick?: () => void;
  className?: string;
}

export function ListRow({
  leading,
  title,
  subtitle,
  trailing,
  highlight = false,
  to,
  onClick,
  className = '',
}: ListRowProps) {
  const rowClasses = `flex items-center gap-3 min-h-[48px] py-3 px-3 rounded-row transition-colors ${
    highlight
      ? 'bg-butter font-semibold dark:bg-butter-dark'
      : 'border-t border-line dark:border-line-dark'
  } ${onClick || to ? 'hover:bg-ground/70 dark:hover:bg-line-dark/40 cursor-pointer' : ''} ${className}`;

  const inner = (
    <>
      {leading && <div className="shrink-0">{leading}</div>}
      <div className="flex-1 min-w-0">
        <div className="text-[14px] text-ink dark:text-ground truncate">{title}</div>
        {subtitle && (
          <div className="text-[13px] text-secondary dark:text-secondary-dark truncate">
            {subtitle}
          </div>
        )}
      </div>
      {trailing && (
        <div className="shrink-0 whitespace-nowrap text-[13px] text-secondary dark:text-secondary-dark tabular-nums">
          {trailing}
        </div>
      )}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={`${rowClasses} no-underline walrus-focus`}>
        {inner}
      </Link>
    );
  }

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        className={`${rowClasses} w-full text-left walrus-focus`}
      >
        {inner}
      </button>
    );
  }

  return <div className={rowClasses}>{inner}</div>;
}

export default ListRow;
