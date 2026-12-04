import React from 'react';

export type BadgeTier = 'BRONZE' | 'SILVER' | 'GOLD' | 'PLATINUM';

export interface BadgeCardProps {
  tier: BadgeTier;
  title: string;
  subtitle: string;
  unlocked?: boolean;
}

const TIER_STYLES: Record<BadgeTier, string> = {
  BRONZE: 'bg-[#E9C5A8] text-[#5C3114]',
  SILVER: 'bg-[#E3E7EE] text-[#2E3238]',
  GOLD: 'bg-[#F4CF55] text-[#5C4208]',
  PLATINUM: 'bg-[#E7E1FF] text-[#3B2A85]',
};

export function BadgeCard({
  tier,
  title,
  subtitle,
  unlocked = false,
}: BadgeCardProps) {
  return (
    <div
      className={`rounded-[18px] p-4 flex flex-col gap-1.5 ${
        unlocked
          ? 'bg-surface dark:bg-surface-dark'
          : 'border-2 border-dashed border-[#C9A23A] bg-transparent'
      }`}
    >
      <span
        className={`self-start text-[11px] font-bold tracking-[0.08em] px-2 py-1 rounded-[6px] ${
          unlocked ? TIER_STYLES[tier] : 'bg-surface text-secondary dark:bg-surface-dark dark:text-secondary-dark'
        }`}
      >
        {tier}
      </span>
      <b className="text-[14px] font-semibold text-ink dark:text-ground">{title}</b>
      <span className="text-[12px] text-[#6B4E12] dark:text-butter-ink-dark">{subtitle}</span>
    </div>
  );
}

export default BadgeCard;
