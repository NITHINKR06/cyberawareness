import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/FirebaseAuthContext';
import { badges } from '../data/mockData';
import { userService } from '../services/backendApi';
import CheckBar from './CheckBar';
import {
  AnchorTile,
  Card,
  Chip,
  EmptyState,
  ListRow,
  PageHeader,
  Progress,
} from './ui';

interface ActivityItem {
  _id?: string;
  id?: string;
  type?: string;
  action?: string;
  details?: string;
  target?: string;
  verdict?: string;
  createdAt?: string;
}

const ROUTE_STOPS = ['Basics', 'Fake KYC', 'UPI tricks', 'Loan apps', 'Investment', 'Quiz'];

const TRENDING_POSTS = [
  { v: 128, t: 'Fake electricity-bill SMS asking to call “officer” — Bengaluru' },
  { v: 94, t: 'Scammers now use courier “customs duty” video calls' },
  { v: 61, t: 'How I got my money back after a UPI collect scam' },
];

export default function Dashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [activityHistory, setActivityHistory] = useState<ActivityItem[]>([]);
  const [loadingActivities, setLoadingActivities] = useState(true);

  useEffect(() => {
    const loadActivities = async () => {
      if (!user) return;
      try {
        setLoadingActivities(true);
        const history = await userService.getHistory();
        setActivityHistory(Array.isArray(history.history) ? history.history : []);
      } catch (error) {
        console.error('Error loading activity history:', error);
      } finally {
        setLoadingActivities(false);
      }
    };
    loadActivities();
  }, [user]);

  if (!user) return null;

  const totalModules = 7;
  const completedModules = Math.min(totalModules, Math.floor((user.totalPoints || 0) / 150));
  const learnPct = Math.min(100, Math.max(15, Math.round((completedModules / totalModules) * 100)));
  const currentLevel = Math.floor((user.totalPoints || 0) / 250) + 1;
  const pointsInLevel = (user.totalPoints || 0) % 250;
  const levelProgress = Math.round((pointsInLevel / 250) * 100);
  const pointsToNext = 250 - pointsInLevel;

  const nextBadge = badges.find((b) => (user.totalPoints || 0) < b.requirementPoints);
  const streak = user.currentStreak || 0;
  const daysActive = Array.from({ length: 7 }, (_, i) => i < Math.min(7, Math.max(1, streak || 5)));

  const todayLabel = new Date().toLocaleDateString('en-IN', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  });

  const handleCheckSubmit = (text: string) => {
    navigate(`/app/analyzer?q=${encodeURIComponent(text)}`);
  };

  return (
    <div className="flex flex-col gap-5">
      <PageHeader
        title={`Morning, ${user.username || 'Friend'}.`}
        subline={`${streak} days of learning in a row. One lesson today keeps the streak going.`}
        actions={
          <span className="text-[13px] text-secondary dark:text-secondary-dark">
            {todayLabel}
          </span>
        }
      />

      <CheckBar
        onSubmit={handleCheckSubmit}
        onUploadClick={() => navigate('/app/analyzer?tab=image')}
        samples={[
          {
            label: '“Your KYC is pending…” SMS',
            value: 'Dear customer your SBI account will be blocked today. Update KYC: sbi-kyc-update.in',
          },
          {
            label: 'WhatsApp lottery message',
            value: 'Congrats! You won ₹25,000 in KBC lucky draw. Pay ₹499 processing fee to claim.',
          },
          {
            label: 'UPI collect request',
            value: 'FlipKart Refund Desk requested ₹4,999. Enter UPI PIN to receive your refund.',
          },
        ]}
      />

      {/* Row 1: 2fr Learn Route + 1fr Anchor Points */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 items-stretch">
        <section className="lg:col-span-2 bg-mint rounded-3xl p-6 md:p-7 flex flex-col gap-6 dark:bg-mint-dark">
          <div className="flex items-start justify-between gap-4">
            <div className="flex flex-col gap-1.5">
              <span className="text-[13px] font-semibold uppercase tracking-[0.06em] text-mint-ink dark:text-mint-ink-dark">
                LEARN · YOUR ROUTE
              </span>
              <h2 className="font-display text-[26px] md:text-[30px] font-bold tracking-[-0.03em] text-ink dark:text-ground m-0">
                Financial scams & identity
              </h2>
            </div>
            <span className="font-display text-[36px] md:text-[44px] font-bold text-mint-ink dark:text-mint-ink-dark tabular-nums">
              {learnPct}%
            </span>
          </div>

          <div className="relative pt-1.5 overflow-x-auto">
            <div className="relative min-w-[420px]">
              <div className="absolute left-3.5 right-3.5 top-5 h-[3px] bg-[#9ED9B6] dark:bg-mint-ink/40" />
              <div
                className="absolute left-3.5 top-5 h-[3px] bg-mint-ink dark:bg-mint-ink-dark"
                style={{ width: `${Math.min(92, learnPct)}%` }}
              />
              <div className="relative flex justify-between">
                {ROUTE_STOPS.map((name, i) => {
                  const done = i < 3;
                  const isCur = i === 3;
                  return (
                    <div
                      key={name}
                      className="flex flex-col items-center gap-2 w-20 text-center"
                    >
                      <span
                        className={`w-[30px] h-[30px] rounded-full flex items-center justify-center text-[13px] font-semibold box-border ${
                          done
                            ? 'bg-mint-ink text-surface'
                            : isCur
                              ? 'bg-surface text-mint-ink border-[3px] border-mint-ink'
                              : 'bg-mint text-mint-ink border-2 border-[#9ED9B6] dark:bg-mint-dark dark:text-mint-ink-dark'
                        }`}
                      >
                        {done ? '✓' : i + 1}
                      </span>
                      <span
                        className={`text-[12px] ${
                          isCur
                            ? 'font-semibold text-ink dark:text-ground'
                            : 'text-mint-ink dark:text-mint-ink-dark'
                        }`}
                      >
                        {name}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 mt-auto">
            <Link
              to="/app/modules"
              className="h-11 px-5 rounded-full bg-ink text-surface text-[14px] font-semibold inline-flex items-center no-underline hover:opacity-90 dark:bg-ground dark:text-ink walrus-focus"
            >
              Continue: UPI collect requests →
            </Link>
            <span className="text-[13px] text-mint-ink dark:text-mint-ink-dark">
              6 min · +40 pts
            </span>
          </div>
        </section>

        <AnchorTile
          kicker="POINTS"
          value={(user.totalPoints || 0).toLocaleString()}
          progress={levelProgress}
          accentColor="#E8B21C"
          footnote={`Level ${currentLevel} · ${pointsToNext} to level ${currentLevel + 1}`}
        >
          <div className="mt-auto pt-2">
            <Progress variant="days" daysActive={daysActive} ariaLabel="Weekly streak" />
          </div>
        </AnchorTile>
      </div>

      {/* Row 2: 3 equal tiles */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch">
        <Link
          to="/app/hygiene"
          className="bg-lilac rounded-3xl p-6 flex flex-col gap-2.5 text-ink no-underline dark:bg-lilac-dark dark:text-ground walrus-focus"
        >
          <span className="text-[13px] font-semibold uppercase tracking-[0.06em] text-lilac-ink dark:text-lilac-ink-dark">
            HYGIENE SCORE
          </span>
          <span className="flex items-baseline gap-2">
            <span className="font-display text-[56px] font-bold leading-none tabular-nums">
              72
            </span>
            <span className="text-[15px] text-lilac-ink dark:text-lilac-ink-dark">
              / 100 · Defender
            </span>
          </span>
          <span className="text-[14px]">Turn on 2FA in your bank app to gain 8 points.</span>
          <span className="mt-auto text-[14px] font-semibold pt-2">See 3 quick fixes →</span>
        </Link>

        <section className="bg-peach rounded-3xl p-6 flex flex-col gap-3 dark:bg-peach-dark">
          <div className="flex items-center justify-between">
            <span className="text-[13px] font-semibold uppercase tracking-[0.06em] text-peach-ink dark:text-peach-ink-dark">
              COMMUNITY · TRENDING
            </span>
            <Link
              to="/app/community"
              className="text-[13px] font-semibold text-ink hover:text-accent no-underline dark:text-ground"
            >
              All
            </Link>
          </div>
          {TRENDING_POSTS.map((post) => (
            <div
              key={post.t}
              className="flex items-start gap-3 pt-2.5 border-t border-[#F5C6A8] dark:border-peach-ink/30"
            >
              <span className="min-w-[36px] h-7 px-2 rounded-full bg-surface text-ink text-[12px] font-semibold flex items-center justify-center shrink-0 tabular-nums dark:bg-surface-dark dark:text-ground">
                ▲ {post.v}
              </span>
              <span className="text-[14px] leading-[1.4] text-ink dark:text-ground">{post.t}</span>
            </div>
          ))}
        </section>

        <Link
          to="/app/achievements"
          className="bg-butter rounded-3xl p-6 flex flex-col gap-3.5 text-ink no-underline dark:bg-butter-dark dark:text-ground walrus-focus"
        >
          <span className="text-[13px] font-semibold uppercase tracking-[0.06em] text-butter-ink dark:text-butter-ink-dark">
            REWARDS · STAMPS
          </span>
          <div className="flex gap-2.5">
            {['BRZ', 'SLV', 'GLD', 'PLT'].map((code, idx) => {
              const unlocked = idx < 3;
              return (
                <span
                  key={code}
                  className={`w-[52px] h-[52px] rounded-full flex items-center justify-center text-[12px] font-bold -rotate-6 ${
                    unlocked
                      ? 'bg-surface text-butter-ink border-2 border-butter-ink dark:bg-surface-dark dark:text-butter-ink-dark dark:border-butter-ink-dark'
                      : 'border-2 border-dashed border-[#C9A23A] text-[#8A6A16]'
                  }`}
                >
                  {code}
                </span>
              );
            })}
          </div>
          <span className="text-[14px]">
            Next:{' '}
            <b className="font-semibold">
              {nextBadge ? nextBadge.name : 'Platinum Champion'}
            </b>{' '}
            {nextBadge ? `at ${nextBadge.requirementPoints.toLocaleString()} points` : ''}
          </span>
          <span className="mt-auto text-[14px] font-semibold pt-1">Open your stamp book →</span>
        </Link>
      </div>

      {/* Row 3: 2fr Recent Checks + 1fr Explore */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 items-stretch">
        <Card
          title="Your recent checks"
          className="lg:col-span-2"
          action={
            <Link
              to="/app/analyzer"
              className="text-ink hover:text-accent no-underline dark:text-ground"
            >
              History
            </Link>
          }
        >
          {loadingActivities ? (
            <div className="py-4 text-[14px] text-secondary dark:text-secondary-dark">
              Loading recent checks…
            </div>
          ) : activityHistory.length === 0 ? (
            <EmptyState
              icon="?"
              tone="sky"
              title="No checks yet"
              text="Paste the next message that feels off — your results will show up here."
              action={
                <Link
                  to="/app/analyzer"
                  className="h-10 px-[18px] rounded-full bg-ink text-surface text-[14px] font-semibold inline-flex items-center no-underline dark:bg-ground dark:text-ink"
                >
                  Check a message
                </Link>
              }
            />
          ) : (
            activityHistory.slice(0, 4).map((item, idx) => {
              const label = item.verdict || item.type || 'Checked';
              const tone =
                label.toLowerCase().includes('scam') || label.toLowerCase().includes('high')
                  ? 'scam'
                  : label.toLowerCase().includes('careful') || label.toLowerCase().includes('med')
                    ? 'careful'
                    : 'safe';
              return (
                <ListRow
                  key={item._id || item.id || idx}
                  leading={
                    <span className="min-w-[96px] inline-flex justify-center">
                      <Chip tone={tone}>{label}</Chip>
                    </span>
                  }
                  title={item.target || item.details || item.action || 'Scam check'}
                  trailing={
                    item.createdAt
                      ? new Date(item.createdAt).toLocaleDateString('en-IN', {
                          day: 'numeric',
                          month: 'short',
                        })
                      : 'Today'
                  }
                />
              );
            })
          )}
        </Card>

        <Card title="Explore">
          <ListRow
            to="/app/timemachine"
            leading={
              <span className="w-11 h-11 rounded-input bg-butter text-butter-ink font-display font-bold text-[15px] flex items-center justify-center dark:bg-butter-dark dark:text-butter-ink-dark">
                ’15
              </span>
            }
            title={<b>Time Machine</b>}
            subtitle="Scams of 2015, 2025 and 2035"
            trailing="→"
          />
          <ListRow
            to="/app/sandbox"
            leading={
              <span className="w-11 h-11 rounded-input bg-lilac text-lilac-ink font-display font-bold text-[15px] flex items-center justify-center dark:bg-lilac-dark dark:text-lilac-ink-dark">
                AI
              </span>
            }
            title={<b>AI sandbox</b>}
            subtitle="Watch WALRUS resist prompt tricks"
            trailing="→"
          />
          <ListRow
            to="/app/extension"
            leading={
              <span className="w-11 h-11 rounded-input bg-sky text-sky-ink font-display font-bold text-[15px] flex items-center justify-center dark:bg-sky-dark dark:text-sky-ink-dark">
                +
              </span>
            }
            title={<b>Browser extension</b>}
            subtitle="Warnings while you browse"
            trailing="→"
          />
          <ListRow
            to="/app/report"
            leading={
              <span className="w-11 h-11 rounded-input bg-rose text-rose-ink font-display font-bold text-[15px] flex items-center justify-center dark:bg-rose-dark dark:text-rose-ink-dark">
                !
              </span>
            }
            title={<b>Report a scam</b>}
            subtitle="File it and track it like a parcel"
            trailing="→"
          />
        </Card>
      </div>
    </div>
  );
}
