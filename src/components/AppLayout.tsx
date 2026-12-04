import { Outlet, useLocation } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useAuth } from '../contexts/FirebaseAuthContext';
import { useTheme } from '../contexts/ThemeContext';
import Auth from './Auth';
import TopNav, { TopNavActive } from './TopNav';
import BottomTabBar, { BottomTabActive } from './BottomTabBar';

function getTopNavActive(pathname: string): TopNavActive {
  if (pathname === '/app' || pathname === '/app/' || pathname.startsWith('/app/dashboard')) {
    return 'home';
  }
  if (pathname.startsWith('/app/modules')) return 'learn';
  if (pathname.startsWith('/app/analyzer')) return 'check';
  if (pathname.startsWith('/app/hygiene')) return 'hygiene';
  if (pathname.startsWith('/app/community')) return 'community';
  if (pathname.startsWith('/app/report')) return 'report';
  if (pathname.startsWith('/app/achievements')) return 'rewards';
  return 'none';
}

function getBottomTabActive(pathname: string): BottomTabActive {
  if (pathname.startsWith('/app/modules')) return 'learn';
  if (pathname.startsWith('/app/analyzer')) return 'check';
  if (pathname.startsWith('/app/community')) return 'community';
  if (pathname.startsWith('/app/profile') || pathname.startsWith('/app/settings')) return 'profile';
  return 'home';
}

export default function AppLayout() {
  const { user } = useAuth();
  const { isDark } = useTheme();
  const location = useLocation();

  if (!user) {
    return <Auth />;
  }

  const topActive = getTopNavActive(location.pathname);
  const bottomActive = getBottomTabActive(location.pathname);

  return (
    <div className="min-h-screen bg-ground font-sans text-ink dark:bg-ground-dark dark:text-ground">
      <TopNav active={topActive} />

      <main className="max-w-[1240px] mx-auto px-4 md:px-6 pt-4 pb-24 md:pb-16">
        <Outlet />
      </main>

      <BottomTabBar active={bottomActive} />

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
