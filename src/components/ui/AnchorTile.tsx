import React from 'react';

export interface AnchorTileProps {
  kicker: string;
  value: React.ReactNode;
  progress?: number;
  accentColor?: string;
  footnote?: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
}

export function AnchorTile({
  kicker,
  value,
  progress,
  accentColor = '#E8B21C',
  footnote,
  children,
  className = '',
}: AnchorTileProps) {
  return (
    <div
      className={`bg-ink text-surface rounded-3xl p-6 md:p-7 flex flex-col gap-3.5 dark:bg-[#14161A] ${className}`}
    >
      <span className="text-[13px] font-semibold uppercase tracking-[0.06em] text-[#C9CDD4]">
        {kicker}
      </span>
      <div className="font-display text-[52px] md:text-[64px] font-bold leading-none tracking-[-0.03em] tabular-nums">
        {value}
      </div>
      {progress !== undefined && (
        <div className="h-1.5 rounded-full bg-[#2E3238] overflow-hidden">
          <div
            className="h-full rounded-full transition-all"
            style={{
              width: `${Math.max(0, Math.min(100, progress))}%`,
              backgroundColor: accentColor,
            }}
          />
        </div>
      )}
      {footnote && <div className="text-[13px] text-[#C9CDD4]">{footnote}</div>}
      {children}
    </div>
  );
}

export default AnchorTile;
