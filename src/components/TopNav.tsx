import React from 'react';
import { Link } from 'react-router-dom';
import { Bell } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../contexts/FirebaseAuthContext';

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

        <Link
          to="/app/settings"
          aria-label="Notifications"
          className="relative w-10 h-10 border border-border rounded-full bg-surface text-ink flex items-center justify-center hover:bg-ground transition-colors dark:bg-surface-dark dark:border-line-dark dark:text-ground walrus-focus"
        >
          <Bell className="w-[18px] h-[18px]" strokeWidth={1.8} aria-hidden="true" />
          <span className="absolute top-2 right-[9px] w-2 h-2 rounded-full bg-[#F2683C] border-2 border-surface dark:border-surface-dark" />
        </Link>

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
