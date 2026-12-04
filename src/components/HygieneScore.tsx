import { useState } from 'react';
import FixCard from './hygiene/FixCard';
import { Button, Card, PageHeader, Progress } from './ui';
import { toastService } from '../utils/toast';

const FIX_ITEMS = [
  {
    id: '2fa',
    title: 'Turn on 2FA in your banking app',
    how: 'Settings › Security › Two-step verification.',
    gain: 8,
    defaultDone: false,
  },
  {
    id: 'pwd',
    title: 'Stop reusing your email password',
    how: 'A password manager makes a unique one for you.',
    gain: 7,
    defaultDone: false,
  },
  {
    id: 'breach',
    title: 'Check your email for breaches',
    how: 'Change any password that shows up.',
    gain: 5,
    defaultDone: false,
  },
  {
    id: 'lock',
    title: 'Set a screen lock on your phone',
    how: 'Settings › Lock screen › PIN or biometric.',
    gain: 3,
    defaultDone: true,
  },
  {
    id: 'updates',
    title: 'Turn on automatic updates',
    how: 'Keep OS and banking apps up to date.',
    gain: 2,
    defaultDone: true,
  },
];

const HABIT_AREAS = [
  { name: 'Passwords', note: 'reused on 2+ accounts', value: 55 },
  { name: 'Links & SMS', note: 'you usually check first', value: 80 },
  { name: 'Two-factor', note: 'off for your bank app', value: 60 },
  { name: 'Breaches', note: 'email not checked yet', value: 40 },
  { name: 'Devices', note: 'auto-updates and screen lock on', value: 95 },
];

export default function HygieneScore() {
  const [doneMap, setDoneMap] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(FIX_ITEMS.map((item) => [item.id, item.defaultDone]))
  );

  const extraScore = FIX_ITEMS.slice(0, 3).reduce(
    (sum, item) => sum + (doneMap[item.id] ? item.gain : 0),
    0
  );
  const score = Math.min(100, 72 + extraScore);
  const tier =
    score >= 85 ? 'Guardian' : score >= 65 ? 'Defender' : score >= 40 ? 'Aware' : 'Beginner';

  const doneCount = Object.values(doneMap).filter(Boolean).length;

  const toggleItem = (id: string) => {
    setDoneMap((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const resetQuiz = () => {
    setDoneMap(Object.fromEntries(FIX_ITEMS.map((item) => [item.id, false])));
    toastService.info('Hygiene checklist reset.');
  };

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Your hygiene score"
        subline="From your 10 answers. It goes up as you fix things below."
        actions={
          <>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => toastService.success('Score card copied to clipboard.')}
            >
              Share score card
            </Button>
            <Button size="sm" onClick={resetQuiz}>
              Retake the quiz
            </Button>
          </>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        <section className="lg:col-span-5 bg-lilac rounded-4xl p-6 md:p-8 flex flex-col gap-5 dark:bg-lilac-dark">
          <span className="text-[13px] font-semibold uppercase tracking-[0.06em] text-lilac-ink dark:text-lilac-ink-dark">
            SCORE
          </span>
          <div className="flex items-baseline gap-3">
            <span className="font-display text-[96px] md:text-[140px] font-bold leading-[0.85] tracking-[-0.04em] text-ink dark:text-ground tabular-nums">
              {score}
            </span>
            <span className="text-[18px] text-lilac-ink dark:text-lilac-ink-dark">/ 100</span>
          </div>
          <span className="font-display text-[28px] font-bold text-ink dark:text-ground">
            You’re a {tier}.
          </span>

          <div className="flex flex-col gap-2 pt-2">
            <Progress variant="tiers" value={score} ariaLabel={`Hygiene score ${score} of 100`} />
            <div className="flex gap-1 max-w-[420px]">
              {[
                { name: 'Beginner', flex: 40 },
                { name: 'Aware', flex: 25 },
                { name: 'Defender', flex: 20 },
                { name: 'Guardian', flex: 15 },
              ].map((t) => (
                <span
                  key={t.name}
                  style={{ flex: t.flex }}
                  className={`text-[12px] ${
                    t.name === tier
                      ? 'font-bold text-ink dark:text-ground'
                      : 'text-lilac-ink dark:text-lilac-ink-dark'
                  }`}
                >
                  {t.name}
                </span>
              ))}
            </div>
          </div>
        </section>

        <Card title="Five habits" className="lg:col-span-7 rounded-4xl p-6 md:p-8 gap-4">
          <div className="flex flex-col gap-4 pt-1">
            {HABIT_AREAS.map((area) => {
              const color =
                area.value >= 80 ? '#2FA866' : area.value >= 60 ? '#7C5CF0' : '#F2683C';
              return (
                <div key={area.name} className="flex flex-col gap-2">
                  <div className="flex items-center justify-between gap-3 text-[14px]">
                    <span>
                      <b className="font-semibold text-ink dark:text-ground">{area.name}</b>{' '}
                      <span className="text-secondary dark:text-secondary-dark">
                        · {area.note}
                      </span>
                    </span>
                    <span className="font-display text-[18px] font-bold text-ink dark:text-ground tabular-nums">
                      {area.value}
                    </span>
                  </div>
                  <Progress variant="thick" value={area.value} color={color} ariaLabel={area.name} />
                </div>
              );
            })}
          </div>
        </Card>
      </div>

      <section className="flex flex-col gap-3">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <h2 className="font-display text-[26px] font-bold tracking-[-0.03em] text-ink dark:text-ground m-0">
            Fix list
          </h2>
          <span className="text-[14px] text-secondary dark:text-secondary-dark">
            {doneCount} of {FIX_ITEMS.length} done · tick one when you’ve done it
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {FIX_ITEMS.map((item) => (
            <FixCard
              key={item.id}
              title={item.title}
              how={item.how}
              gain={item.gain}
              done={Boolean(doneMap[item.id])}
              onToggle={() => toggleItem(item.id)}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
