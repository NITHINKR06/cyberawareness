import { useTranslation } from 'react-i18next';
import { Link, NavLink, Outlet } from 'react-router-dom';
import { BookOpen, Clock, LogIn, MessageSquare, Search } from 'lucide-react';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useAuth } from '../contexts/FirebaseAuthContext';
import { useTheme } from '../contexts/ThemeContext';

export default function PublicLayout() {
  const { user } = useAuth();
  const { t } = useTranslation();
  const { isDark } = useTheme();

  const navigation = [
    { label: t('guestDemo.analyze'), icon: Search, path: '/analyzer' },
    { label: t('nav.learn'), icon: BookOpen, path: '/modules' },
    { label: t('nav.timeMachine'), icon: Clock, path: '/timemachine' },
    { label: t('nav.community'), icon: MessageSquare, path: '/community' },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
        <div className="mx-auto grid max-w-6xl grid-cols-[1fr_auto] items-center gap-x-4 px-3 sm:px-6 lg:grid-cols-[1fr_auto_1fr]">
          <Link to="/analyzer" className="col-start-1 row-start-1 flex h-14 w-fit items-center gap-2 rounded-md font-black tracking-wide">
            <img src="/WalrusLogo.png" alt="" width="32" height="32" className="size-8 object-contain" />
            WALRUS
          </Link>

          <nav aria-label={t('guestDemo.navigation')} className="col-span-2 col-start-1 row-start-2 grid grid-cols-4 border-t border-slate-100 dark:border-slate-800 lg:col-span-1 lg:col-start-2 lg:row-start-1 lg:flex lg:gap-2 lg:border-0">
            {navigation.map(({ label, icon: Icon, path }) => (
              <NavLink
                key={path}
                to={path}
                className={({ isActive }) => `flex min-w-0 flex-col items-center justify-center gap-1 rounded-md px-1 py-2 text-center text-xs font-semibold leading-tight sm:px-3 sm:text-sm lg:flex-row lg:gap-2 lg:whitespace-nowrap ${
                  isActive
                    ? 'bg-teal-50 text-teal-800 dark:bg-teal-950 dark:text-teal-200'
                    : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
              >
                <Icon className="size-4 shrink-0" aria-hidden="true" />
                {label}
              </NavLink>
            ))}
          </nav>

          <div className="col-start-2 row-start-1 flex items-center justify-end gap-3 lg:col-start-3">
            {user ? (
              <Link to="/app/dashboard" className="rounded-md px-2 py-2 text-sm font-semibold hover:underline">
                {t('nav.dashboard')}
              </Link>
            ) : (
              <>
                <Link to="/auth?mode=register" className="hidden rounded-md px-2 py-2 text-sm font-semibold text-slate-600 hover:underline sm:inline dark:text-slate-300">
                  {t('auth.signUp')}
                </Link>
                <Link to="/auth" className="inline-flex items-center gap-2 rounded-md border border-slate-300 px-3 py-2 text-sm font-semibold hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800">
                  <LogIn className="size-4" aria-hidden="true" />
                  {t('auth.signIn')}
                </Link>
              </>
            )}
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl px-3 py-5 sm:px-6 sm:py-9">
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
