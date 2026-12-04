import React from 'react';

export interface CardProps {
  title?: string;
  action?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}

export function Card({ title, action, children, className = '' }: CardProps) {
  return (
    <section
      className={`bg-surface rounded-3xl p-5 md:p-6 flex flex-col gap-1 dark:bg-surface-dark ${className}`}
    >
      {(title || action) && (
        <div className="flex items-center justify-between gap-4 mb-2">
          {title ? (
            <h2 className="font-display text-[22px] font-bold tracking-[-0.03em] text-ink dark:text-ground m-0">
              {title}
            </h2>
          ) : (
            <span />
          )}
          {action && <div className="text-[13px] font-semibold">{action}</div>}
        </div>
      )}
      {children}
    </section>
  );
}

export default Card;
