import React from 'react';

export interface EmptyStateProps {
  icon?: string;
  tone?: 'sky' | 'mint' | 'peach' | 'rose' | 'butter' | 'lilac';
  title: string;
  text: string;
  action?: React.ReactNode;
}

const TONE_ICON: Record<NonNullable<EmptyStateProps['tone']>, string> = {
  sky: 'bg-sky text-sky-ink dark:bg-sky-dark dark:text-sky-ink-dark',
  mint: 'bg-mint text-mint-ink dark:bg-mint-dark dark:text-mint-ink-dark',
  peach: 'bg-peach text-peach-ink dark:bg-peach-dark dark:text-peach-ink-dark',
  rose: 'bg-rose text-rose-ink dark:bg-rose-dark dark:text-rose-ink-dark',
  butter: 'bg-butter text-butter-ink dark:bg-butter-dark dark:text-butter-ink-dark',
  lilac: 'bg-lilac text-lilac-ink dark:bg-lilac-dark dark:text-lilac-ink-dark',
};

export function EmptyState({
  icon = '?',
  tone = 'sky',
  title,
  text,
  action,
}: EmptyStateProps) {
  return (
    <div className="bg-surface rounded-3xl p-8 flex flex-col items-center gap-2.5 text-center border border-line dark:bg-surface-dark dark:border-line-dark">
      <span
        className={`font-display w-16 h-16 rounded-full flex items-center justify-center text-[28px] font-bold ${TONE_ICON[tone]}`}
      >
        {icon}
      </span>
      <b className="font-display text-[22px] font-bold text-ink dark:text-ground">{title}</b>
      <span className="text-[14px] text-secondary dark:text-secondary-dark max-w-[280px] leading-[1.45]">
        {text}
      </span>
      {action && <div className="pt-1">{action}</div>}
    </div>
  );
}

export default EmptyState;
