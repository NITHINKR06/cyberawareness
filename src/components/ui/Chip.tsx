import React from 'react';

export type ChipTone =
  | 'safe'
  | 'careful'
  | 'scam'
  | 'neutral'
  | 'mint'
  | 'sky'
  | 'lilac'
  | 'peach'
  | 'rose'
  | 'butter';

export interface ChipProps {
  tone?: ChipTone;
  source?: boolean;
  count?: boolean;
  children: React.ReactNode;
  className?: string;
}

const TONE_CLASSES: Record<ChipTone, string> = {
  safe: 'bg-mint text-mint-ink dark:bg-mint-dark dark:text-mint-ink-dark',
  mint: 'bg-mint text-mint-ink dark:bg-mint-dark dark:text-mint-ink-dark',
  careful: 'bg-butter text-butter-ink dark:bg-butter-dark dark:text-butter-ink-dark',
  butter: 'bg-butter text-butter-ink dark:bg-butter-dark dark:text-butter-ink-dark',
  scam: 'bg-rose text-rose-ink dark:bg-rose-dark dark:text-rose-ink-dark',
  rose: 'bg-rose text-rose-ink dark:bg-rose-dark dark:text-rose-ink-dark',
  sky: 'bg-sky text-sky-ink dark:bg-sky-dark dark:text-sky-ink-dark',
  lilac: 'bg-lilac text-lilac-ink dark:bg-lilac-dark dark:text-lilac-ink-dark',
  peach: 'bg-peach text-peach-ink dark:bg-peach-dark dark:text-peach-ink-dark',
  neutral: 'bg-ground text-secondary dark:bg-line-dark dark:text-secondary-dark',
};

export function Chip({
  tone = 'neutral',
  source = false,
  count = false,
  children,
  className = '',
}: ChipProps) {
  if (count) {
    return (
      <span
        className={`min-w-[22px] h-[22px] px-1.5 rounded-full text-[12px] font-semibold inline-flex items-center justify-center tabular-nums ${TONE_CLASSES[tone]} ${className}`}
      >
        {children}
      </span>
    );
  }

  return (
    <span
      className={`inline-flex items-center rounded-full font-semibold whitespace-nowrap ${
        source ? 'text-[13px] py-2 px-3 bg-ground text-ink dark:bg-line-dark dark:text-ground' : `text-[12px] py-1 px-2.5 ${TONE_CLASSES[tone]}`
      } ${className}`}
    >
      {children}
    </span>
  );
}

export default Chip;
