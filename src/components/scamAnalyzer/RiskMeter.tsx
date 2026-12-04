import React from 'react';

export interface RiskMeterProps {
  score: number; // 0..10
  compact?: boolean;
}

export function RiskMeter({ score, compact = false }: RiskMeterProps) {
  const clamped = Math.max(0, Math.min(10, score));
  const filledTicks = Math.round((clamped / 10) * 20);

  const isScam = clamped >= 7;
  const isCareful = clamped >= 4 && clamped < 7;

  const fillColor = isScam ? '#881337' : isCareful ? '#713F12' : '#14532D';
  const trackColor = isScam ? '#F2A7B3' : isCareful ? '#F4CF55' : '#9ED9B6';

  if (compact) {
    return (
      <div
        role="img"
        aria-label={`Risk ${clamped.toFixed(1)} of 10`}
        className="flex items-center gap-2.5 w-full"
      >
        <b className="font-display text-[26px] font-bold text-ink dark:text-ground tabular-nums">
          {clamped.toFixed(1)}
        </b>
        <div
          className="flex-1 h-2.5 rounded-full overflow-hidden"
          style={{ backgroundColor: trackColor }}
        >
          <div
            className="h-full rounded-full"
            style={{ width: `${(clamped / 10) * 100}%`, backgroundColor: fillColor }}
          />
        </div>
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={`Risk ${clamped.toFixed(1)} of 10`}
      className="flex flex-col gap-2 w-full max-w-[320px]"
    >
      <span className="text-[13px]" style={{ color: fillColor }}>
        <b className="font-display text-[32px] font-bold text-ink dark:text-ground tabular-nums">
          {clamped.toFixed(1)}
        </b>{' '}
        / 10 risk
      </span>
      <div className="flex items-end gap-1 h-7">
        {Array.from({ length: 20 }).map((_, idx) => {
          const isTall = (idx + 1) % 5 === 0;
          const isFilled = idx < filledTicks;
          return (
            <span
              key={idx}
              className="flex-1 rounded-[2px]"
              style={{
                height: isTall ? '28px' : '18px',
                backgroundColor: isFilled ? fillColor : trackColor,
              }}
            />
          );
        })}
      </div>
    </div>
  );
}

export default RiskMeter;
