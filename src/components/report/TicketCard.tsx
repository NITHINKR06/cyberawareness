import React from 'react';

export type TicketStatus = 'Sent' | 'Reviewing' | 'Verified' | 'Resolved' | 'Dismissed';

export interface TicketCardProps {
  id: string;
  title: string;
  status: TicketStatus;
  step: number; // 1..4
}

const STEPS = ['Sent', 'Reviewing', 'Verified', 'Resolved'] as const;

export function TicketCard({ id, title, status, step }: TicketCardProps) {
  const chipStyle =
    status === 'Resolved' || status === 'Verified'
      ? 'bg-mint text-mint-ink dark:bg-mint-dark dark:text-mint-ink-dark'
      : status === 'Dismissed'
        ? 'bg-ground text-secondary dark:bg-line-dark dark:text-secondary-dark'
        : 'bg-butter text-butter-ink dark:bg-butter-dark dark:text-butter-ink-dark';

  return (
    <article className="bg-surface rounded-card-sm overflow-hidden border border-line dark:bg-surface-dark dark:border-line-dark">
      <div className="px-5 py-[18px] flex items-start justify-between gap-3">
        <div className="flex flex-col gap-1">
          <span className="text-[12px] text-secondary dark:text-secondary-dark">
            Complaint #{id}
          </span>
          <b className="text-[15px] font-semibold text-ink dark:text-ground">{title}</b>
        </div>
        <span
          className={`text-[12px] font-semibold px-2.5 py-1 rounded-full whitespace-nowrap ${chipStyle}`}
        >
          {status}
        </span>
      </div>

      <div className="border-t-2 border-dashed border-border px-5 py-4 flex gap-1.5 dark:border-line-dark">
        {STEPS.map((label, idx) => {
          const stepNumber = idx + 1;
          const done = stepNumber <= step;
          const active = stepNumber === step;
          return (
            <div key={label} className="flex-1 flex flex-col gap-1.5">
              <span
                className={`h-1.5 rounded-full ${
                  done ? 'bg-rose-ink dark:bg-rose-ink-dark' : 'bg-line dark:bg-line-dark'
                }`}
              />
              <span
                className={`text-[11px] ${
                  active
                    ? 'font-semibold text-ink dark:text-ground'
                    : 'text-secondary dark:text-secondary-dark'
                }`}
              >
                {label}
              </span>
            </div>
          );
        })}
      </div>
    </article>
  );
}

export default TicketCard;
