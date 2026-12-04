import React from 'react';

export interface FilterChipProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  selected?: boolean;
  disabled?: boolean;
  children: React.ReactNode;
}

export function FilterChip({
  selected = false,
  disabled = false,
  className = '',
  children,
  ...rest
}: FilterChipProps) {
  return (
    <button
      type={rest.type || 'button'}
      disabled={disabled}
      aria-pressed={selected}
      className={`h-10 px-4 rounded-full inline-flex items-center text-[14px] transition-colors whitespace-nowrap walrus-focus ${
        selected
          ? 'bg-ink text-surface font-semibold border border-ink dark:bg-ground dark:text-ink dark:border-ground'
          : 'bg-surface text-ink border border-border hover:bg-ground font-medium dark:bg-surface-dark dark:text-ground dark:border-line-dark dark:hover:bg-line-dark'
      } ${disabled ? 'opacity-50 cursor-not-allowed' : ''} ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}

export default FilterChip;
