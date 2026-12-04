import React from 'react';

export type VerdictType = 'safe' | 'careful' | 'scam';

export interface VerdictCardProps {
  verdict: VerdictType;
  target?: string;
  summary?: string;
  score: number;
  reasons: string[];
  sources?: string[];
  nextStepText?: string;
  onReport?: () => void;
  onSavePdf?: () => void;
}

const VERDICT_META: Record<
  VerdictType,
  { word: string; bg: string; text: string; defaultSummary: string }
> = {
  safe: {
    word: 'Safe.',
    bg: 'bg-mint dark:bg-mint-dark',
    text: 'text-mint-ink dark:text-mint-ink-dark',
    defaultSummary: 'No known scam signals found. Still, never share an OTP.',
  },
  careful: {
    word: 'Careful.',
    bg: 'bg-butter dark:bg-butter-dark',
    text: 'text-butter-ink dark:text-butter-ink-dark',
    defaultSummary: 'Some unusual signals. Verify independently before acting.',
  },
  scam: {
    word: 'Scam.',
    bg: 'bg-rose dark:bg-rose-dark',
    text: 'text-rose-ink dark:text-rose-ink-dark',
    defaultSummary: 'Don’t open it, and don’t share any OTP.',
  },
};

export function VerdictCard({
  verdict,
  target,
  summary,
  score,
  reasons,
  sources = [],
  nextStepText = 'Already entered details? Call 1930.',
  onReport,
  onSavePdf,
}: VerdictCardProps) {
  const meta = VERDICT_META[verdict];

  return (
    <div className="bg-surface rounded-3xl overflow-hidden border border-line dark:bg-surface-dark dark:border-line-dark">
      <div className={`${meta.bg} p-6 md:p-7 flex flex-wrap items-end justify-between gap-4`}>
        <div className="flex flex-col gap-1.5">
          <span className={`text-[13px] font-semibold uppercase tracking-[0.06em] ${meta.text}`}>
            VERDICT{target ? ` · ${target}` : ''}
          </span>
          <span
            className={`font-display text-[52px] md:text-[64px] font-bold leading-[0.95] tracking-[-0.04em] ${meta.text}`}
          >
            {meta.word}
          </span>
          <span className="text-[15px] text-ink dark:text-ground">
            {summary || meta.defaultSummary}
          </span>
        </div>

        <div className={`text-[13px] ${meta.text}`}>
          <b className="font-display text-[32px] font-bold text-ink dark:text-ground tabular-nums">
            {score.toFixed(1)}
          </b>{' '}
          / 10 risk
        </div>
      </div>

      <div className="px-6 md:px-7 py-6 flex flex-col gap-3">
        <b className="font-display text-[20px] font-bold text-ink dark:text-ground">Why</b>
        <div className="flex flex-col gap-2">
          {reasons.map((reason, idx) => (
            <span key={idx} className="text-[14px] text-ink dark:text-ground leading-[1.5]">
              {String(idx + 1).padStart(2, '0')} · {reason}
            </span>
          ))}
        </div>

        {sources.length > 0 && (
          <div className="pt-2 flex flex-wrap items-center gap-1.5">
            <span className="text-[12px] text-secondary dark:text-secondary-dark mr-1">
              Checked against:
            </span>
            {sources.map((src) => (
              <span
                key={src}
                className="text-[12px] font-semibold px-2.5 py-1 rounded-full bg-ground text-ink dark:bg-line-dark dark:text-ground"
              >
                {src}
              </span>
            ))}
          </div>
        )}
      </div>

      {(onReport || onSavePdf) && (
        <div className="mx-6 md:mx-7 mb-7 p-4 bg-ground rounded-2xl flex flex-wrap items-center gap-2.5 dark:bg-ground-dark">
          <span className="flex-1 text-[14px] text-ink dark:text-ground min-w-[180px]">
            {nextStepText}
          </span>
          {onSavePdf && (
            <button
              type="button"
              onClick={onSavePdf}
              className="h-10 px-[18px] rounded-full bg-surface border border-border text-[14px] font-medium text-ink hover:bg-ground dark:bg-surface-dark dark:border-line-dark dark:text-ground walrus-focus"
            >
              Save PDF
            </button>
          )}
          {onReport && (
            <button
              type="button"
              onClick={onReport}
              className="h-10 px-[18px] rounded-full bg-ink text-surface text-[14px] font-semibold hover:bg-[#2E3238] dark:bg-ground dark:text-ink walrus-focus"
            >
              Report it
            </button>
          )}
        </div>
      )}
    </div>
  );
}

export default VerdictCard;
