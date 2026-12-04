import React from 'react';

export interface SkeletonProps {
  rows?: number;
  className?: string;
}

export function Skeleton({ rows = 3, className = '' }: SkeletonProps) {
  return (
    <div
      className={`bg-surface rounded-3xl p-6 flex flex-col gap-3.5 dark:bg-surface-dark ${className}`}
      aria-busy="true"
      aria-label="Loading"
    >
      <span className="w-[180px] h-[22px] rounded-lg bg-line dark:bg-line-dark animate-pulse motion-reduce:animate-none" />
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="flex items-center gap-3.5">
          <span className="w-24 h-6 rounded-full bg-line dark:bg-line-dark animate-pulse motion-reduce:animate-none" />
          <span className="flex-1 h-3.5 rounded-[6px] bg-ground dark:bg-surface-dark animate-pulse motion-reduce:animate-none" />
          <span className="w-[60px] h-3 rounded-[6px] bg-ground dark:bg-surface-dark animate-pulse motion-reduce:animate-none" />
        </div>
      ))}
    </div>
  );
}

export default Skeleton;
