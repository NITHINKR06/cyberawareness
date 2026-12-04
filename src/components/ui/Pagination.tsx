import React from 'react';

export interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export function Pagination({
  currentPage,
  totalPages,
  onPageChange,
}: PaginationProps) {
  if (totalPages <= 1) return null;

  const pages: (number | 'ellipsis')[] = [];
  if (totalPages <= 5) {
    for (let i = 1; i <= totalPages; i++) pages.push(i);
  } else {
    pages.push(1);
    if (currentPage > 3) pages.push('ellipsis');
    const start = Math.max(2, currentPage - 1);
    const end = Math.min(totalPages - 1, currentPage + 1);
    for (let i = start; i <= end; i++) pages.push(i);
    if (currentPage < totalPages - 2) pages.push('ellipsis');
    pages.push(totalPages);
  }

  return (
    <nav aria-label="Pagination" className="flex flex-wrap items-center gap-1.5">
      <button
        type="button"
        disabled={currentPage <= 1}
        onClick={() => onPageChange(currentPage - 1)}
        aria-label="Previous page"
        className="w-10 h-10 rounded-full flex items-center justify-center text-[14px] bg-ground text-ink disabled:opacity-40 hover:bg-border/60 transition-colors dark:bg-surface-dark dark:text-ground walrus-focus"
      >
        ←
      </button>
      {pages.map((p, idx) =>
        p === 'ellipsis' ? (
          <span
            key={`el-${idx}`}
            className="w-10 h-10 rounded-full flex items-center justify-center text-[14px] bg-ground text-secondary dark:bg-surface-dark dark:text-secondary-dark"
          >
            …
          </span>
        ) : (
          <button
            key={p}
            type="button"
            onClick={() => onPageChange(p)}
            aria-current={p === currentPage ? 'page' : undefined}
            className={`w-10 h-10 rounded-full flex items-center justify-center text-[14px] tabular-nums transition-colors walrus-focus ${
              p === currentPage
                ? 'bg-ink text-surface font-semibold dark:bg-ground dark:text-ink'
                : 'bg-ground text-ink hover:bg-border/60 dark:bg-surface-dark dark:text-ground'
            }`}
          >
            {p}
          </button>
        )
      )}
      <button
        type="button"
        disabled={currentPage >= totalPages}
        onClick={() => onPageChange(currentPage + 1)}
        aria-label="Next page"
        className="w-10 h-10 rounded-full flex items-center justify-center text-[14px] bg-ground text-ink disabled:opacity-40 hover:bg-border/60 transition-colors dark:bg-surface-dark dark:text-ground walrus-focus"
      >
        →
      </button>
    </nav>
  );
}

export default Pagination;
