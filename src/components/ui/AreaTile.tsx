import React from 'react';
import { Link } from 'react-router-dom';

export type AreaName = 'learn' | 'check' | 'hygiene' | 'community' | 'report' | 'rewards';

export interface AreaTileProps {
  area: AreaName;
  kicker: string;
  title: string;
  children?: React.ReactNode;
  cta?: React.ReactNode;
  as?: 'div' | 'a' | 'link';
  href?: string;
  to?: string;
  hero?: boolean;
  className?: string;
}

const AREA_STYLES: Record<AreaName, { bg: string; kicker: string }> = {
  learn: {
    bg: 'bg-mint dark:bg-mint-dark',
    kicker: 'text-mint-ink dark:text-mint-ink-dark',
  },
  check: {
    bg: 'bg-sky dark:bg-sky-dark',
    kicker: 'text-sky-ink dark:text-sky-ink-dark',
  },
  hygiene: {
    bg: 'bg-lilac dark:bg-lilac-dark',
    kicker: 'text-lilac-ink dark:text-lilac-ink-dark',
  },
  community: {
    bg: 'bg-peach dark:bg-peach-dark',
    kicker: 'text-peach-ink dark:text-peach-ink-dark',
  },
  report: {
    bg: 'bg-rose dark:bg-rose-dark',
    kicker: 'text-rose-ink dark:text-rose-ink-dark',
  },
  rewards: {
    bg: 'bg-butter dark:bg-butter-dark',
    kicker: 'text-butter-ink dark:text-butter-ink-dark',
  },
};

export function AreaTile({
  area,
  kicker,
  title,
  children,
  cta,
  as = 'div',
  href,
  to,
  hero = false,
  className = '',
}: AreaTileProps) {
  const style = AREA_STYLES[area];
  const baseClass = `flex flex-col gap-3 md:gap-4 min-h-[200px] p-4 sm:p-6 md:p-7 ${
    hero ? 'rounded-4xl' : 'rounded-[22px] md:rounded-3xl'
  } ${style.bg} text-ink dark:text-ground ${className}`;

  const content = (
    <>
      <div className="flex flex-col gap-1.5">
        <span
          className={`text-[13px] font-semibold uppercase tracking-[0.06em] ${style.kicker}`}
        >
          {kicker}
        </span>
        <h3 className="font-display font-bold text-[22px] md:text-[30px] leading-[1.1] tracking-[-0.03em] m-0">
          {title}
        </h3>
      </div>
      {children && <div className="text-[14px] md:text-[15px] leading-[1.5]">{children}</div>}
      {cta && <div className="mt-auto pt-2">{cta}</div>}
    </>
  );

  if (as === 'link' && to) {
    return (
      <Link to={to} className={`${baseClass} no-underline group walrus-focus`}>
        {content}
      </Link>
    );
  }

  if (as === 'a' && href) {
    return (
      <a href={href} className={`${baseClass} no-underline group walrus-focus`}>
        {content}
      </a>
    );
  }

  return <div className={baseClass}>{content}</div>;
}

export default AreaTile;
