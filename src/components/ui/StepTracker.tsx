import React from 'react';

export interface StepItem {
  label: string;
  caption?: string;
}

export interface StepTrackerProps {
  steps: StepItem[];
  currentStep: number; // 1-based
  variant?: 'pills' | 'bars';
  tint?: 'rose' | 'mint' | 'sky' | 'peach';
}

const TINT_CLASSES: Record<'rose' | 'mint' | 'sky' | 'peach', { bg: string; badge: string }> = {
  rose: { bg: 'bg-rose dark:bg-rose-dark', badge: 'bg-rose-ink text-surface' },
  mint: { bg: 'bg-mint dark:bg-mint-dark', badge: 'bg-mint-ink text-surface' },
  sky: { bg: 'bg-sky dark:bg-sky-dark', badge: 'bg-sky-ink text-surface' },
  peach: { bg: 'bg-peach dark:bg-peach-dark', badge: 'bg-peach-ink text-surface' },
};

export function StepTracker({
  steps,
  currentStep,
  variant = 'pills',
  tint = 'rose',
}: StepTrackerProps) {
  if (variant === 'bars') {
    return (
      <ol className="grid grid-cols-2 sm:grid-cols-4 gap-3 list-none p-0 m-0">
        {steps.map((step, idx) => {
          const num = idx + 1;
          const isCurrent = num === currentStep;
          const opacity = num < currentStep ? 0.4 + idx * 0.2 : isCurrent ? 1 : 0.2;
          return (
            <li
              key={step.label}
              aria-current={isCurrent ? 'step' : undefined}
              className="flex flex-col gap-1.5"
            >
              <span
                className="h-2 rounded-full"
                style={{
                  backgroundColor: isCurrent ? '#881337' : '#7C2D12',
                  opacity: Math.min(1, opacity),
                }}
              />
              {step.caption && (
                <span className="text-[12px] text-secondary dark:text-secondary-dark">
                  {step.caption}
                </span>
              )}
              <b className="text-[14px] font-semibold text-ink dark:text-ground">
                {step.label}
              </b>
            </li>
          );
        })}
      </ol>
    );
  }

  const colors = TINT_CLASSES[tint];
  return (
    <ol className="flex flex-wrap items-center gap-2 list-none p-0 m-0">
      {steps.map((step, idx) => {
        const num = idx + 1;
        const active = num === currentStep;
        return (
          <li
            key={step.label}
            aria-current={active ? 'step' : undefined}
            className={`flex-1 min-w-[140px] flex items-center gap-2.5 px-3.5 py-2.5 rounded-full text-[14px] ${
              active
                ? `${colors.bg} font-semibold text-ink dark:text-ground`
                : 'bg-ground text-secondary dark:bg-surface-dark dark:text-secondary-dark'
            }`}
          >
            <span
              className={`w-[26px] h-[26px] rounded-full flex items-center justify-center text-[13px] font-semibold shrink-0 ${
                active ? colors.badge : 'bg-surface text-ink dark:bg-line-dark dark:text-ground'
              }`}
            >
              {num}
            </span>
            <span className="truncate">{step.label}</span>
          </li>
        );
      })}
    </ol>
  );
}

export default StepTracker;
