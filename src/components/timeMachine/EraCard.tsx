import React from 'react';

export interface EraCardProps {
  year: '2015' | '2025' | '2035';
  title: string;
  description: string;
  selected: boolean;
  onSelect: () => void;
}

const ERA_TINT: Record<'2015' | '2025' | '2035', string> = {
  '2015': 'bg-butter dark:bg-butter-dark',
  '2025': 'bg-peach dark:bg-peach-dark',
  '2035': 'bg-lilac dark:bg-lilac-dark',
};

export function EraCard({
  year,
  title,
  description,
  selected,
  onSelect,
}: EraCardProps) {
  return (
    <button
      type="button"
      role="tab"
      aria-selected={selected}
      onClick={onSelect}
      className={`text-left flex flex-col gap-2.5 p-6 md:p-7 rounded-4xl border-[3px] transition-colors walrus-focus ${
        selected
          ? `${ERA_TINT[year]} border-ink dark:border-ground`
          : 'bg-surface border-transparent hover:bg-surface/80 dark:bg-surface-dark'
      }`}
    >
      <span className="font-display text-[64px] md:text-[88px] font-bold leading-[0.9] tracking-[-0.04em] text-ink dark:text-ground">
        {year}
      </span>
      <b className="text-[16px] font-semibold text-ink dark:text-ground">{title}</b>
      <span className="text-[13px] text-[#2E3238] dark:text-secondary-dark">{description}</span>
    </button>
  );
}

export default EraCard;
