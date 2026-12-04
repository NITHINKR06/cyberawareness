import React from 'react';
import { Link } from 'react-router-dom';

export type BottomTabActive = 'home' | 'learn' | 'check' | 'community' | 'profile';

export interface BottomTabBarProps {
  active: BottomTabActive;
}

export function BottomTabBar({ active }: BottomTabBarProps) {
  const items: Array<{
    id: BottomTabActive;
    label: string;
    to: string;
    glyph: string;
    isCenter?: boolean;
  }> = [
    { id: 'home', label: 'Home', to: '/app/dashboard', glyph: 'H' },
    { id: 'learn', label: 'Learn', to: '/app/modules', glyph: 'L' },
    { id: 'check', label: 'Check', to: '/app/analyzer', glyph: '✓', isCenter: true },
    { id: 'community', label: 'People', to: '/app/community', glyph: 'P' },
    { id: 'profile', label: 'Me', to: '/app/profile', glyph: 'A' },
  ];

  return (
    <nav
      aria-label="Mobile navigation"
      className="md:hidden fixed bottom-0 inset-x-0 z-50 h-[76px] pb-[env(safe-area-inset-bottom)] bg-surface border-t border-line grid grid-cols-5 items-center dark:bg-surface-dark dark:border-line-dark"
    >
      {items.map((item) => {
        const isActive = item.id === active;
        if (item.isCenter) {
          return (
            <Link
              key={item.id}
              to={item.to}
              aria-current={isActive ? 'page' : undefined}
              className="flex flex-col items-center justify-center gap-1 text-[11px] font-medium text-secondary dark:text-secondary-dark no-underline"
            >
              <span className="w-12 h-8 rounded-full bg-ink text-surface dark:bg-ground dark:text-ink font-bold flex items-center justify-center text-[14px]">
                {item.glyph}
              </span>
              <span className={isActive ? 'text-ink font-semibold dark:text-ground' : ''}>
                {item.label}
              </span>
            </Link>
          );
        }

        return (
          <Link
            key={item.id}
            to={item.to}
            aria-current={isActive ? 'page' : undefined}
            className={`flex flex-col items-center justify-center gap-1 text-[11px] no-underline ${
              isActive
                ? 'text-ink font-semibold dark:text-ground'
                : 'text-secondary dark:text-secondary-dark'
            }`}
          >
            <span
              className={`w-8 h-8 rounded-full font-display font-bold flex items-center justify-center text-[14px] ${
                isActive
                  ? 'bg-sky text-ink dark:bg-sky-dark dark:text-sky-ink-dark'
                  : 'bg-ground text-ink dark:bg-line-dark dark:text-ground'
              }`}
            >
              {item.glyph}
            </span>
            <span>{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}

export default BottomTabBar;
