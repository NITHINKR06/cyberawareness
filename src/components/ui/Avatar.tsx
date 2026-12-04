import React from 'react';

export interface AvatarProps {
  name: string;
  id?: string;
  size?: 28 | 34 | 40 | 56 | 112;
  className?: string;
}

const TINTS = [
  'bg-peach text-peach-ink dark:bg-peach-dark dark:text-peach-ink-dark',
  'bg-sky text-sky-ink dark:bg-sky-dark dark:text-sky-ink-dark',
  'bg-mint text-mint-ink dark:bg-mint-dark dark:text-mint-ink-dark',
  'bg-butter text-butter-ink dark:bg-butter-dark dark:text-butter-ink-dark',
  'bg-lilac text-lilac-ink dark:bg-lilac-dark dark:text-lilac-ink-dark',
];

function hashIndex(seed: string): number {
  let h = 0;
  for (let i = 0; i < seed.length; i++) {
    h = (h * 31 + seed.charCodeAt(i)) | 0;
  }
  return Math.abs(h) % TINTS.length;
}

const SIZE_CLASSES: Record<NonNullable<AvatarProps['size']>, string> = {
  28: 'w-7 h-7 text-[12px]',
  34: 'w-[34px] h-[34px] text-[13px]',
  40: 'w-10 h-10 text-[14px]',
  56: 'w-14 h-14 text-[24px] font-display',
  112: 'w-28 h-28 text-[52px] font-display bg-surface border border-border text-ink dark:bg-surface-dark dark:border-line-dark dark:text-ground',
};

export function Avatar({ name, id, size = 40, className = '' }: AvatarProps) {
  const initial = (name?.trim()?.[0] || 'A').toUpperCase();
  const tint = size === 112 ? '' : TINTS[hashIndex(id || name || 'A')];

  return (
    <span
      className={`rounded-full inline-flex items-center justify-center font-semibold shrink-0 ${SIZE_CLASSES[size]} ${tint} ${className}`}
    >
      {initial}
    </span>
  );
}

export default Avatar;
