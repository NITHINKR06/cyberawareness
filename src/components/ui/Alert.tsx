import React from 'react';

export type AlertTone = 'warning' | 'danger' | 'success' | 'info';

export interface AlertProps {
  tone?: AlertTone;
  title?: string;
  children: React.ReactNode;
  className?: string;
}

const TONE_STYLES: Record<AlertTone, string> = {
  warning: 'bg-butter text-butter-ink dark:bg-butter-dark dark:text-butter-ink-dark',
  danger: 'bg-rose text-rose-ink dark:bg-rose-dark dark:text-rose-ink-dark',
  success: 'bg-mint text-mint-ink dark:bg-mint-dark dark:text-mint-ink-dark',
  info: 'bg-sky text-sky-ink dark:bg-sky-dark dark:text-sky-ink-dark',
};

export function Alert({
  tone = 'info',
  title,
  children,
  className = '',
}: AlertProps) {
  return (
    <div
      role="alert"
      className={`rounded-2xl px-4 py-3.5 text-[14px] leading-[1.5] ${TONE_STYLES[tone]} ${className}`}
    >
      {title && <b className="font-semibold mr-1">{title}</b>}
      <span>{children}</span>
    </div>
  );
}

export default Alert;
