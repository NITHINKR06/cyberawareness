import React from 'react';

export interface FormCardProps {
  title?: string;
  onSubmit?: (e: React.FormEvent) => void;
  footerLeft?: React.ReactNode;
  footerRight?: React.ReactNode;
  topSlot?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}

export function FormCard({
  title,
  onSubmit,
  footerLeft,
  footerRight,
  topSlot,
  children,
  className = '',
}: FormCardProps) {
  const inner = (
    <>
      {topSlot}
      {title && (
        <h2 className="font-display text-[22px] font-bold tracking-[-0.03em] text-ink dark:text-ground m-0">
          {title}
        </h2>
      )}
      <div className="flex flex-col gap-6">{children}</div>
      {(footerLeft || footerRight) && (
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5 dark:border-line-dark">
          <div>{footerLeft}</div>
          <div>{footerRight}</div>
        </div>
      )}
    </>
  );

  const cardClass = `bg-surface rounded-4xl p-5 md:p-8 flex flex-col gap-5 dark:bg-surface-dark ${className}`;

  if (onSubmit) {
    return (
      <form onSubmit={onSubmit} className={cardClass}>
        {inner}
      </form>
    );
  }

  return <div className={cardClass}>{inner}</div>;
}

export default FormCard;
