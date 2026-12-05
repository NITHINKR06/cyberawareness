import { useCallback, useEffect, useRef, useState } from 'react';
import { keepAliveService } from '../services/backendApi';
import { ThoughtLine, ThoughtLineStatus } from './ui';

const WAKE_STEPS = [
  'Pinging Render backend',
  'Spinning up server instance (~60s)',
  'Connecting to MongoDB Atlas',
  'Verifying API health',
];

const SHOW_DELAY_MS = 1200;
const EXPECTED_WAKE_MS = 60000;
const MAX_WAIT_MS = 75000;
const RETRY_INTERVAL_MS = 3000;

export default function ServerWakeMonitor() {
  const [visible, setVisible] = useState(false);
  const [status, setStatus] = useState<ThoughtLineStatus>('idle');
  const [progressPct, setProgressPct] = useState(0);
  const [doneSummary, setDoneSummary] = useState<string | undefined>(undefined);
  const wakingRef = useRef(false);
  const lastPingOkAtRef = useRef<number>(0);

  const runWakeCheck = useCallback(async () => {
    if (wakingRef.current) return;
    wakingRef.current = true;
    const startTime = Date.now();
    let showTimer: number | null = null;
    let progressTimer: number | null = null;
    let hideTimer: number | null = null;

    const cleanupTimers = () => {
      if (showTimer !== null) window.clearTimeout(showTimer);
      if (progressTimer !== null) window.clearInterval(progressTimer);
      if (hideTimer !== null) window.clearTimeout(hideTimer);
    };

    showTimer = window.setTimeout(() => {
      setStatus('thinking');
      setVisible(true);
      setProgressPct(6);
      progressTimer = window.setInterval(() => {
        const elapsed = Date.now() - startTime;
        setProgressPct(Math.min(95, Math.round((elapsed / EXPECTED_WAKE_MS) * 100)));
      }, 400);
    }, SHOW_DELAY_MS);

    try {
      while (Date.now() - startTime < MAX_WAIT_MS) {
        const res = await keepAliveService.ping();
        if (res && res.ok) {
          lastPingOkAtRef.current = Date.now();
          const totalSec = ((Date.now() - startTime) / 1000).toFixed(1);
          cleanupTimers();
          if (Date.now() - startTime >= SHOW_DELAY_MS) {
            setProgressPct(100);
            setDoneSummary(`Server awake in ${totalSec}s`);
            setStatus('done');
            setVisible(true);
            hideTimer = window.setTimeout(() => {
              setVisible(false);
              setStatus('idle');
            }, 3500);
          } else {
            setVisible(false);
            setStatus('idle');
          }
          return;
        }
        await new Promise((resolve) => window.setTimeout(resolve, RETRY_INTERVAL_MS));
      }

      cleanupTimers();
      setStatus('error');
      setVisible(true);
    } finally {
      wakingRef.current = false;
    }
  }, []);

  useEffect(() => {
    runWakeCheck();

    const onWakingEvent = () => {
      runWakeCheck();
    };
    const onVisibilityChange = () => {
      if (
        document.visibilityState === 'visible' &&
        Date.now() - lastPingOkAtRef.current > 5 * 60 * 1000
      ) {
        runWakeCheck();
      }
    };

    window.addEventListener('walrus:server-waking', onWakingEvent);
    document.addEventListener('visibilitychange', onVisibilityChange);
    return () => {
      window.removeEventListener('walrus:server-waking', onWakingEvent);
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, [runWakeCheck]);

  if (!visible || status === 'idle') return null;

  return (
    <div className="fixed bottom-4 right-4 left-4 sm:left-auto sm:w-[380px] z-50 shadow-float rounded-2xl">
      <ThoughtLine
        status={status}
        title="Waking Render server…"
        doneSummary={doneSummary}
        errorSummary="Server is taking longer than expected"
        steps={WAKE_STEPS}
        stepIntervalMs={15000}
        progressPct={progressPct}
        tone="lilac"
        onDismiss={() => {
          setVisible(false);
          setStatus('idle');
        }}
      />
    </div>
  );
}
