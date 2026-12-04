import { useState } from 'react';
import { Link, NavLink, Outlet } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useAuth } from '../contexts/FirebaseAuthContext';
import { useTheme } from '../contexts/ThemeContext';

const PUBLIC_LINKS = [
  { label: 'Check', to: '/analyzer' },
  { label: 'Learn', to: '/modules' },
  { label: 'Community', to: '/community' },
  { label: 'Time Machine', to: '/timemachine' },
];

export default function PublicLayout() {
  const { user } = useAuth();
  const { isDark } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-ground font-sans text-ink dark:bg-ground-dark dark:text-ground">
      <header className="max-w-[1240px] mx-auto px-4 md:px-6 py-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            to="/analyzer"
            aria-label="WALRUS home"
            className="flex items-baseline gap-0.5 text-ink dark:text-ground no-underline walrus-focus rounded-md"
          >
            <span className="font-display text-[26px] font-bold tracking-[-0.03em]">
              walrus
            </span>
            <span className="w-[9px] h-[9px] rounded-full bg-accent dark:bg-accent-dark" />
          </Link>

          <nav aria-label="Public" className="hidden md:flex items-center gap-1">
            {PUBLIC_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `h-10 px-3.5 flex items-center text-[15px] no-underline rounded-full transition-colors walrus-focus ${
                    isActive
                      ? 'font-semibold text-accent dark:text-accent-dark'
                      : 'text-ink hover:text-accent dark:text-ground dark:hover:text-accent-dark'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            {user ? (
              <Link
                to="/app/dashboard"
                className="h-12 px-6 rounded-full bg-ink text-surface font-semibold text-[15px] inline-flex items-center justify-center no-underline hover:opacity-90 transition-opacity dark:bg-ground dark:text-ink walrus-focus"
              >
                Open app
              </Link>
            ) : (
              <>
                <Link
                  to="/auth"
                  className="h-11 px-[18px] rounded-full inline-flex items-center text-[15px] font-semibold text-ink hover:text-accent no-underline dark:text-ground dark:hover:text-accent-dark walrus-focus"
                >
                  Sign in
                </Link>
                <Link
                  to="/auth?mode=register"
                  className="h-12 px-6 rounded-full bg-ink text-surface font-semibold text-[15px] inline-flex items-center justify-center whitespace-nowrap no-underline hover:opacity-90 transition-opacity dark:bg-ground dark:text-ink walrus-focus"
                >
                  Join free
                </Link>
              </>
            )}

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              className="md:hidden w-11 h-11 rounded-full bg-surface border border-border flex items-center justify-center text-ink dark:bg-surface-dark dark:border-line-dark dark:text-ground walrus-focus"
            >
              {menuOpen ? <X className="w-[18px] h-[18px]" strokeWidth={1.8} /> : <Menu className="w-[18px] h-[18px]" strokeWidth={1.8} />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav
            aria-label="Mobile public"
            className="md:hidden mt-3 p-3 rounded-2xl bg-surface border border-line flex flex-col gap-1 dark:bg-surface-dark dark:border-line-dark"
          >
            {PUBLIC_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `h-11 px-4 rounded-row flex items-center text-[15px] no-underline ${
                    isActive
                      ? 'bg-sky text-sky-ink font-semibold dark:bg-sky-dark dark:text-sky-ink-dark'
                      : 'text-ink dark:text-ground'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        )}
      </header>

      <main className="max-w-[1240px] mx-auto px-4 md:px-6 pt-4 pb-16">
        <Outlet />
      </main>

      <ToastContainer
        position="bottom-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme={isDark ? 'dark' : 'light'}
      />
    </div>
  );
}
