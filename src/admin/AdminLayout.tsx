import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/FirebaseAuthContext';

interface AdminLayoutProps {
  children: React.ReactNode;
}

type AdminNavId = 'overview' | 'reports' | 'users' | 'content' | 'scams';

function getActiveAdminNav(pathname: string): AdminNavId {
  if (pathname.startsWith('/admin/reports')) return 'reports';
  if (pathname.startsWith('/admin/users')) return 'users';
  if (
    pathname.startsWith('/admin/posts') ||
    pathname.startsWith('/admin/comments') ||
    pathname.startsWith('/admin/topics')
  ) {
    return 'content';
  }
  if (pathname.startsWith('/admin/scams')) return 'scams';
  return 'overview';
}

const ADMIN_NAV_ITEMS: Array<{ id: AdminNavId; label: string; to: string }> = [
  { id: 'overview', label: 'Overview', to: '/admin' },
  { id: 'reports', label: 'Reports', to: '/admin/reports' },
  { id: 'users', label: 'Users', to: '/admin/users' },
  { id: 'content', label: 'Content', to: '/admin/posts' },
  { id: 'scams', label: 'Scam database', to: '/admin/scams' },
];

const AdminLayout: React.FC<AdminLayoutProps> = ({ children }) => {
  const location = useLocation();
  const { user } = useAuth();
  const active = getActiveAdminNav(location.pathname);
  const initial = (user?.username?.[0] || user?.email?.[0] || 'M').toUpperCase();

  return (
    <div className="min-h-screen bg-ground font-sans text-ink dark:bg-ground-dark dark:text-ground">
      <header className="w-full min-h-[88px] px-4 md:px-6 py-4 flex flex-wrap items-center justify-between gap-3 md:gap-5">
        <Link
          to="/admin"
          aria-label="WALRUS admin home"
          className="flex items-center gap-2.5 text-ink dark:text-ground no-underline walrus-focus rounded-md"
        >
          <span className="flex items-baseline gap-0.5">
            <span className="font-display text-[26px] font-bold tracking-[-0.03em]">
              walrus
            </span>
            <span className="w-[9px] h-[9px] rounded-full bg-[#7C5CF0]" />
          </span>
          <span className="text-[12px] font-semibold px-2.5 py-1 rounded-full bg-lilac text-lilac-ink dark:bg-lilac-dark dark:text-lilac-ink-dark">
            Admin
          </span>
        </Link>

        <nav
          aria-label="Admin"
          className="flex flex-wrap items-center gap-0.5 p-[5px] bg-lilac rounded-full dark:bg-lilac-dark"
        >
          {ADMIN_NAV_ITEMS.map((item) => {
            const on = item.id === active;
            return (
              <Link
                key={item.id}
                to={item.to}
                aria-current={on ? 'page' : undefined}
                className={`flex items-center h-[38px] px-4 rounded-full text-[14px] no-underline transition-colors walrus-focus ${
                  on
                    ? 'bg-ink text-surface font-semibold dark:bg-ground dark:text-ink'
                    : 'text-lilac-ink hover:bg-surface/40 font-medium dark:text-lilac-ink-dark'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            to="/app/dashboard"
            className="h-10 px-3.5 border border-border rounded-full bg-surface inline-flex items-center text-[13px] font-semibold text-ink no-underline hover:bg-ground transition-colors dark:bg-surface-dark dark:border-line-dark dark:text-ground walrus-focus"
          >
            Open user app
          </Link>
          <span
            aria-label={`Signed in as ${user?.username || 'Moderator'}`}
            className="w-10 h-10 rounded-full bg-ink text-surface flex items-center justify-center font-semibold text-[14px] dark:bg-ground dark:text-ink"
          >
            {initial}
          </span>
        </div>
      </header>

      <main className="max-w-[1240px] mx-auto px-4 md:px-6 pt-4 pb-16">
        {children}
      </main>
    </div>
  );
};

export default AdminLayout;
