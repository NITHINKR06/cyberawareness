import React from 'react';

export interface StampProps {
  code: string;
  label: string;
  dateOrProgress: string;
  collected?: boolean;
  tiltDeg?: number;
}

export function Stamp({
  code,
  label,
  dateOrProgress,
  collected = false,
  tiltDeg = -6,
}: StampProps) {
  return (
    <div className="flex flex-col items-center gap-2">
      <div
        style={{ transform: `rotate(${tiltDeg}deg)` }}
        className={`w-[104px] h-[104px] rounded-full flex flex-col items-center justify-center box-border ${
          collected
            ? 'bg-surface text-butter-ink border-[3px] border-butter-ink outline outline-2 outline-butter-ink -outline-offset-[10px] dark:bg-surface-dark dark:text-butter-ink-dark dark:border-butter-ink-dark dark:outline-butter-ink-dark'
            : 'text-[#9C7A2A] border-2 border-dashed border-[#C9A23A] dark:text-butter-ink-dark/70'
        }`}
      >
        <b className="font-display text-[20px] font-bold leading-none">{code}</b>
        <span className="text-[10px] font-semibold tracking-[0.08em] uppercase mt-1">
          {dateOrProgress}
        </span>
      </div>
      <span className="text-[12px] font-medium text-ink dark:text-ground text-center">
        {label}
      </span>
    </div>
  );
}

export default Stamp;
