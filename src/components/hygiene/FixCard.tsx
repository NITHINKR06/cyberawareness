import React from 'react';

export interface FixCardProps {
  title: string;
  how: string;
  gain: number;
  done: boolean;
  onToggle: () => void;
}

export function FixCard({ title, how, gain, done, onToggle }: FixCardProps) {
  return (
    <label
      className={`min-h-[160px] p-5 rounded-[22px] flex flex-col gap-2.5 cursor-pointer transition-colors ${
        done
          ? 'bg-mint dark:bg-mint-dark'
          : 'bg-surface dark:bg-surface-dark'
      }`}
    >
      <span className="flex items-center justify-between gap-2">
        <input
          type="checkbox"
          checked={done}
          onChange={onToggle}
          className="w-[22px] h-[22px] m-0 accent-lilac-ink cursor-pointer"
        />
        <span className="text-[12px] font-semibold px-2.5 py-1 rounded-full bg-surface text-ink whitespace-nowrap dark:bg-surface-dark dark:text-ground tabular-nums">
          +{gain}
        </span>
      </span>
      <b
        className={`font-display text-[18px] font-bold leading-snug ${
          done
            ? 'line-through text-mint-ink dark:text-mint-ink-dark'
            : 'text-ink dark:text-ground'
        }`}
      >
        {title}
      </b>
      <span className="text-[13px] text-secondary dark:text-secondary-dark">
        {done ? 'Done. Keep it on.' : how}
      </span>
    </label>
  );
}

export default FixCard;
