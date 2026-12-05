import { useEffect, useState } from 'react';
import { Check, ChevronDown, AlertCircle } from 'lucide-react';

export type ThoughtLineStatus = 'idle' | 'thinking' | 'done' | 'error';

export interface ThoughtLineProps {
  status: ThoughtLineStatus;
  steps: string[];
  activeStep?: number;
  title?: string;
  doneSummary?: string;
  errorSummary?: string;
  stepIntervalMs?: number;
  progressPct?: number;
  tone?: 'sky' | 'lilac' | 'mint' | 'surface';
  onDismiss?: () => void;
  className?: string;
}

const TONE_CLASSES: Record<NonNullable<ThoughtLineProps['tone']>, string> = {
  sky: 'bg-sky text-ink dark:bg-sky-dark dark:text-ground',
  lilac: 'bg-lilac text-ink dark:bg-lilac-dark dark:text-ground',
  mint: 'bg-mint text-ink dark:bg-mint-dark dark:text-ground',
  surface: 'bg-surface border border-border text-ink dark:bg-surface-dark dark:border-line-dark dark:text-ground',
};

export function ThoughtLine({
  status,
  steps,
  activeStep,
  title = 'Thinking',
  doneSummary,
  errorSummary,
  stepIntervalMs = 1100,
  progressPct,
  tone = 'surface',
  onDismiss,
  className = '',
}: ThoughtLineProps) {
  const [elapsedMs, setElapsedMs] = useState(0);
  const [autoStep, setAutoStep] = useState(0);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    if (status !== 'thinking') return;
    setElapsedMs(0);
    setAutoStep(0);
    setExpanded(true);
    const start = Date.now();

    const timer = window.setInterval(() => {
      const diff = Date.now() - start;
      setElapsedMs(diff);
      if (activeStep === undefined && steps.length > 1) {
        setAutoStep(Math.min(steps.length - 1, Math.floor(diff / stepIntervalMs)));
      }
    }, 100);

    return () => window.clearInterval(timer);
  }, [status, stepIntervalMs, steps.length, activeStep]);

  useEffect(() => {
    if (status === 'done') {
      setExpanded(false);
    } else if (status === 'error') {
      setExpanded(true);
    }
  }, [status]);

  if (status === 'idle') return null;

  const currentStep = activeStep ?? autoStep;
  const seconds = (elapsedMs / 1000).toFixed(1);

  const headerLabel =
    status === 'thinking'
      ? title
      : status === 'error'
        ? errorSummary || 'Stopped before finishing'
        : doneSummary || `Completed in ${seconds}s · ${steps.length} steps`;

  return (
    <div
      role="status"
      aria-live="polite"
      className={`rounded-2xl px-4 py-3 transition-all ${TONE_CLASSES[tone]} ${className}`}
    >
      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          aria-expanded={expanded}
          className="flex-1 flex items-center gap-2.5 text-left bg-transparent border-0 p-0 cursor-pointer text-inherit walrus-focus rounded-lg"
        >
          {status === 'thinking' ? (
            <span className="relative flex h-2.5 w-2.5 shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-accent" />
            </span>
          ) : status === 'error' ? (
            <AlertCircle className="w-4 h-4 text-[#C0262D] shrink-0" aria-hidden="true" />
          ) : (
            <span className="w-4 h-4 rounded-full bg-mint-ink text-surface flex items-center justify-center shrink-0">
              <Check className="w-2.5 h-2.5" strokeWidth={3} aria-hidden="true" />
            </span>
          )}

          <span className="text-[13px] font-semibold leading-tight truncate">{headerLabel}</span>
          <span className="text-[12px] font-mono text-secondary dark:text-secondary-dark tabular-nums shrink-0">
            {seconds}s
          </span>
          <ChevronDown
            className={`w-4 h-4 text-secondary dark:text-secondary-dark shrink-0 transition-transform duration-200 ${
              expanded ? 'rotate-180' : ''
            }`}
            aria-hidden="true"
          />
        </button>

        {onDismiss && (
          <button
            type="button"
            onClick={onDismiss}
            aria-label="Dismiss"
            className="text-[12px] font-semibold text-secondary hover:text-ink dark:text-secondary-dark dark:hover:text-ground px-1.5 py-0.5 rounded bg-transparent border-0 cursor-pointer"
          >
            ✕
          </button>
        )}
      </div>

      {status === 'thinking' && progressPct !== undefined && (
        <div className="mt-2.5 h-1.5 w-full rounded-full bg-ground overflow-hidden dark:bg-line-dark">
          <div
            className="h-full rounded-full bg-accent transition-all duration-300"
            style={{ width: `${Math.max(4, Math.min(100, progressPct))}%` }}
          />
        </div>
      )}

      <div
        className={`grid transition-all duration-200 ease-out ${
          expanded ? 'grid-rows-[1fr] opacity-100 mt-2.5' : 'grid-rows-[0fr] opacity-0'
        }`}
      >
        <div className="overflow-hidden">
          <ol className="m-0 pl-1 list-none flex flex-col gap-1.5 border-l-2 border-border dark:border-line-dark ml-1">
            {steps.map((step, idx) => {
              const isDone = status === 'done' || (status === 'thinking' && idx < currentStep);
              const isActive = status === 'thinking' && idx === currentStep;
              return (
                <li
                  key={step}
                  className={`pl-3 text-[12px] flex items-center gap-2 transition-colors ${
                    isActive
                      ? 'font-semibold text-ink dark:text-ground'
                      : isDone
                        ? 'text-secondary dark:text-secondary-dark'
                        : 'text-secondary/60 dark:text-secondary-dark/60'
                  }`}
                >
                  <span className="w-3.5 text-center shrink-0">
                    {isDone ? '✓' : isActive ? '›' : '·'}
                  </span>
                  <span>{step}</span>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </div>
  );
}

export default ThoughtLine;
