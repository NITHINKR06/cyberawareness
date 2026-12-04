import { useEffect, useState } from 'react';
import { useAuth } from '../contexts/FirebaseAuthContext';
import { userService } from '../services/backendApi';
import {
  getHygieneSummary,
  HYGIENE_FIX_ITEMS,
  loadHygieneDoneMap,
  saveHygieneDoneMap,
} from '../utils/hygiene';
import FixCard from './hygiene/FixCard';
import { Button, Card, PageHeader, Progress } from './ui';
import { toastService } from '../utils/toast';

export default function HygieneScore() {
  const { user } = useAuth();
  const [doneMap, setDoneMap] = useState<Record<string, boolean>>(() =>
    loadHygieneDoneMap(user?.id)
  );
  const [checksCount, setChecksCount] = useState<number>(0);

  useEffect(() => {
    setDoneMap(loadHygieneDoneMap(user?.id));
  }, [user?.id]);

  useEffect(() => {
    if (!user) return;
    userService
      .getHistory()
      .then((res) => {
        setChecksCount(Array.isArray(res?.history) ? res.history.length : 0);
      })
      .catch(() => setChecksCount(0));
  }, [user]);

  const { score, tier } = getHygieneSummary(doneMap);
  const doneCount = Object.values(doneMap).filter(Boolean).length;

  const deviceItemsDone =
    (doneMap.lock ? 50 : 0) + (doneMap.updates ? 50 : 0);
  const linkScore = Math.min(100, checksCount * 20);

  const habitAreas = [
    {
      name: 'Passwords',
      note: doneMap.pwd ? 'unique email password set' : 'reused passwords not fixed yet',
      value: doneMap.pwd ? 100 : 0,
    },
    {
      name: 'Links & SMS',
      note:
        checksCount > 0
          ? `${checksCount} message${checksCount === 1 ? '' : 's'} checked`
          : 'no messages checked yet',
      value: linkScore,
    },
    {
      name: 'Two-factor',
      note: doneMap['2fa'] ? 'enabled on your bank app' : 'off for your bank app',
      value: doneMap['2fa'] ? 100 : 0,
    },
    {
      name: 'Breaches',
      note: doneMap.breach ? 'email checked for breaches' : 'email not checked yet',
      value: doneMap.breach ? 100 : 0,
    },
    {
      name: 'Devices',
      note:
        deviceItemsDone === 100
          ? 'auto-updates and screen lock on'
          : deviceItemsDone === 50
            ? '1 of 2 device protections on'
            : 'screen lock & auto-updates not confirmed',
      value: deviceItemsDone,
    },
  ];

  const toggleItem = (id: string) => {
    setDoneMap((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      saveHygieneDoneMap(next, user?.id);
      return next;
    });
  };

  const resetQuiz = () => {
    const empty = Object.fromEntries(HYGIENE_FIX_ITEMS.map((item) => [item.id, false]));
    setDoneMap(empty);
    saveHygieneDoneMap(empty, user?.id);
    toastService.info('Hygiene checklist reset.');
  };

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Your hygiene score"
        subline="Based on the security habits you’ve completed below."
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
            {habitAreas.map((area) => {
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
            {doneCount} of {HYGIENE_FIX_ITEMS.length} done · tick one when you’ve done it
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {HYGIENE_FIX_ITEMS.map((item) => (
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
