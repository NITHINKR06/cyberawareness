import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Bell } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../contexts/FirebaseAuthContext';
import { userService } from '../services/backendApi';
import { getHygieneSummary, loadHygieneDoneMap } from '../utils/hygiene';

export type TopNavActive =
  | 'home'
  | 'learn'
  | 'check'
  | 'hygiene'
  | 'community'
  | 'report'
  | 'rewards'
  | 'none';

export interface TopNavProps {
  active: TopNavActive;
}

const NAV_ITEMS: Array<{
  id: Exclude<TopNavActive, 'none'>;
  label: string;
  to: string;
  dotColor: string;
}> = [
  { id: 'home', label: 'Home', to: '/app/dashboard', dotColor: '#3451F0' },
  { id: 'learn', label: 'Learn', to: '/app/modules', dotColor: '#2FA866' },
  { id: 'check', label: 'Check', to: '/app/analyzer', dotColor: '#3451F0' },
  { id: 'hygiene', label: 'Hygiene', to: '/app/hygiene', dotColor: '#7C5CF0' },
  { id: 'community', label: 'Community', to: '/app/community', dotColor: '#F2683C' },
  { id: 'report', label: 'Report', to: '/app/report', dotColor: '#E0435A' },
  { id: 'rewards', label: 'Rewards', to: '/app/achievements', dotColor: '#E8B21C' },
];

export function TopNav({ active }: TopNavProps) {
  const { user } = useAuth();
  const { i18n } = useTranslation();
  const [notifOpen, setNotifOpen] = useState(false);
  const [recentItems, setRecentItems] = useState<Array<{ id: string; text: string; date: string }>>([]);
  const [hasUnread, setHasUnread] = useState(false);
  const notifRef = useRef<HTMLDivElement>(null);

  const hygiene = getHygieneSummary(loadHygieneDoneMap(user?.id));

  useEffect(() => {
    setHasUnread(hygiene.remainingCount > 0);
  }, [hygiene.remainingCount]);

  useEffect(() => {
    if (!notifOpen || !user) return;
    userService
      .getHistory()
      .then((res) => {
        const list = Array.isArray(res?.history) ? res.history.slice(0, 4) : [];
        setRecentItems(
          list.map((item: { _id?: string; id?: string; details?: string; action?: string; target?: string; createdAt?: string }, idx: number) => ({
            id: item._id || item.id || String(idx),
            text: item.target || item.details || item.action || 'Activity recorded',
            date: item.createdAt
              ? new Date(item.createdAt).toLocaleDateString('en-IN', {
                  day: 'numeric',
                  month: 'short',
                })
              : 'Today',
          }))
        );
      })
      .catch(() => setRecentItems([]));
  }, [notifOpen, user]);

  useEffect(() => {
    if (!notifOpen) return;
    const onPointerDown = (e: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setNotifOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setNotifOpen(false);
    };
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [notifOpen]);

  const cycleLanguage = () => {
    const langs = ['en', 'hi', 'kn'];
    const current = i18n.language?.slice(0, 2) || 'en';
    const next = langs[(langs.indexOf(current) + 1) % langs.length];
    i18n.changeLanguage(next);
  };

  const initial = (user?.username?.[0] || user?.email?.[0] || 'A').toUpperCase();

  return (
    <header className="w-full min-h-[88px] px-4 md:px-6 py-4 flex flex-wrap items-center justify-between gap-3 md:gap-5 text-ink dark:text-ground">
      <Link
        to="/app/dashboard"
        aria-label="WALRUS home"
        className="flex items-baseline gap-0.5 text-ink dark:text-ground no-underline walrus-focus rounded-md"
      >
        <span className="font-display text-[26px] font-bold tracking-[-0.03em]">
          walrus
        </span>
        <span className="w-[9px] h-[9px] rounded-full bg-accent dark:bg-accent-dark" />
      </Link>

      <nav
        aria-label="Main"
        className="hidden md:flex flex-wrap items-center gap-0.5 p-[5px] bg-ink rounded-full dark:bg-surface-dark"
      >
        {NAV_ITEMS.map((item) => {
          const on = item.id === active;
          return (
            <Link
              key={item.id}
              to={item.to}
              aria-current={on ? 'page' : undefined}
              className={`flex items-center gap-2 h-[38px] px-4 rounded-full text-[14px] no-underline transition-colors walrus-focus ${
                on
                  ? 'bg-surface text-ink font-semibold dark:bg-ground dark:text-ink'
                  : 'text-[#C9CDD4] hover:text-surface font-medium'
              }`}
            >
              {on && (
                <span
                  className="w-[7px] h-[7px] rounded-full shrink-0"
                  style={{ backgroundColor: item.dotColor }}
                />
              )}
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={cycleLanguage}
          aria-label={`Language: ${i18n.language || 'en'}`}
          className="h-10 px-3 border border-border rounded-full bg-surface text-[13px] font-semibold text-ink hover:bg-ground transition-colors dark:bg-surface-dark dark:border-line-dark dark:text-ground walrus-focus"
        >
          EN · हिं · ಕ
        </button>

        <div ref={notifRef} className="relative">
          <button
            type="button"
            onClick={() => {
              setNotifOpen((prev) => !prev);
              setHasUnread(false);
            }}
            aria-label="Notifications"
            aria-expanded={notifOpen}
            className="relative w-10 h-10 border border-border rounded-full bg-surface text-ink flex items-center justify-center hover:bg-ground transition-colors dark:bg-surface-dark dark:border-line-dark dark:text-ground walrus-focus"
          >
            <Bell className="w-[18px] h-[18px]" strokeWidth={1.8} aria-hidden="true" />
            {hasUnread && (
              <span className="absolute top-2 right-[9px] w-2 h-2 rounded-full bg-[#F2683C] border-2 border-surface dark:border-surface-dark" />
            )}
          </button>

          {notifOpen && (
            <div
              role="dialog"
              aria-label="Notifications"
              className="absolute right-0 mt-2 w-[300px] sm:w-[330px] rounded-3xl bg-surface border border-border shadow-float p-4 z-50 flex flex-col gap-3 dark:bg-surface-dark dark:border-line-dark"
            >
              <div className="flex items-center justify-between">
                <span className="font-display text-[16px] font-bold text-ink dark:text-ground">
                  Notifications
                </span>
                <Link
                  to="/app/profile#settings"
                  onClick={() => setNotifOpen(false)}
                  className="text-[12px] font-semibold text-accent no-underline hover:underline"
                >
                  Preferences
                </Link>
              </div>

              <div className="flex flex-col gap-2">
                {hygiene.nextFix && (
                  <Link
                    to="/app/hygiene"
                    onClick={() => setNotifOpen(false)}
                    className="p-3 rounded-2xl bg-lilac text-ink no-underline text-[13px] leading-[1.4] hover:opacity-90 dark:bg-lilac-dark dark:text-ground"
                  >
                    <b className="font-semibold">Security tip:</b> {hygiene.nextFix.title} (+
                    {hygiene.nextFix.gain} pts)
                  </Link>
                )}

                {recentItems.length > 0 ? (
                  recentItems.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between gap-2 py-2 border-t border-line text-[13px] dark:border-line-dark"
                    >
                      <span className="text-ink dark:text-ground truncate">{item.text}</span>
                      <span className="text-[11px] text-secondary dark:text-secondary-dark shrink-0">
                        {item.date}
                      </span>
                    </div>
                  ))
                ) : !hygiene.nextFix ? (
                  <p className="text-[13px] text-secondary dark:text-secondary-dark m-0 py-2">
                    You’re all caught up.
                  </p>
                ) : null}
              </div>
            </div>
          )}
        </div>

        <Link
          to="/app/profile"
          aria-label="Your profile"
          className="w-10 h-10 rounded-full bg-peach text-peach-ink flex items-center justify-center font-semibold text-[14px] no-underline dark:bg-peach-dark dark:text-peach-ink-dark walrus-focus"
        >
          {initial}
        </Link>
      </div>
    </header>
  );
}

export default TopNav;
