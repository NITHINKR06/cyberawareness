import { lazy, Suspense } from 'react';
import { createBrowserRouter, Navigate } from 'react-router-dom';
import { FirebaseAuthProvider as AuthProvider } from '../contexts/FirebaseAuthContext';
import { ThemeProvider } from '../contexts/ThemeContext';
import ScamAnalyzer from '../components/ScamAnalyzer';
import AppLayout from '../components/AppLayout';
import PublicLayout from '../components/PublicLayout';

const Auth = lazy(() => import('../components/Auth'));
const DemoWorkspace = lazy(() => import('../components/DemoWorkspace'));
const Dashboard = lazy(() => import('../components/Dashboard'));
const LearningModules = lazy(() => import('../components/LearningModules'));
const Achievements = lazy(() => import('../components/Achievements'));
const ReportScam = lazy(() => import('../components/ReportScam'));
const SecuritySandbox = lazy(() => import('../components/SecuritySandbox'));
const TimeMachine = lazy(() => import('../components/TimeMachine'));
const TimeMachinePage = lazy(() => import('../pages/TimeMachinePage'));
const UserProfile = lazy(() => import('../components/UserProfile'));
const Settings = lazy(() => import('../components/Settings'));
const Community = lazy(() => import('../components/Community'));
const AdminPanel = lazy(() => import('../admin/AdminPanel'));
const FirebaseAdminLogin = lazy(() => import('../components/FirebaseAdminLogin'));
const HygieneScore = lazy(() => import('../components/HygieneScore'));
const ExtensionPreview = lazy(() => import('../components/ExtensionPreview'));

const routeLoading = <p role="status" className="p-6 text-center">Loading page…</p>;

export const router = createBrowserRouter([
  // Public routes - accessible without login
  {
    path: '/',
    element: <ThemeProvider><AuthProvider><PublicLayout /></AuthProvider></ThemeProvider>,
    children: [
      {
        index: true,
        element: <Navigate to="/analyzer" replace />,
      },
      {
        path: 'analyzer',
        element: <ScamAnalyzer showGuestDemo />,
      },
      {
        path: 'demo',
        element: <Suspense fallback={routeLoading}><DemoWorkspace /></Suspense>,
      },
      {
        path: 'modules',
        element: <Suspense fallback={routeLoading}><LearningModules /></Suspense>,
      },
      {
        path: 'community',
        element: <Suspense fallback={routeLoading}><Community /></Suspense>,
      },
      {
        path: 'hygiene',
        element: <Suspense fallback={routeLoading}><HygieneScore /></Suspense>,
      },
      {
        path: 'timemachine',
        element: <Suspense fallback={routeLoading}><TimeMachine /></Suspense>,
      },
    ],
  },
  
  // Protected routes - require authentication
  {
    path: '/app',
    element: <ThemeProvider><AuthProvider><AppLayout /></AuthProvider></ThemeProvider>,
    children: [
      {
        index: true,
        element: <Suspense fallback={routeLoading}><Dashboard /></Suspense>,
      },
      {
        path: 'dashboard',
        element: <Suspense fallback={routeLoading}><Dashboard /></Suspense>,
      },
      {
        path: 'modules',
        element: <Suspense fallback={routeLoading}><LearningModules /></Suspense>,
      },
      {
        path: 'achievements',
        element: <Suspense fallback={routeLoading}><Achievements /></Suspense>,
      },
      {
        path: 'report',
        element: <Suspense fallback={routeLoading}><ReportScam /></Suspense>,
      },
      {
        path: 'analyzer',
        element: <ScamAnalyzer />,
      },
      {
        path: 'sandbox',
        element: <Suspense fallback={routeLoading}><SecuritySandbox /></Suspense>,
      },
      {
        path: 'timemachine',
        element: <Suspense fallback={routeLoading}><TimeMachine /></Suspense>,
      },
      {
        path: 'profile',
        element: <Suspense fallback={routeLoading}><UserProfile /></Suspense>,
      },
      {
        path: 'settings',
        element: <Suspense fallback={routeLoading}><Settings /></Suspense>,
      },
      {
        path: 'extension',
        element: <Suspense fallback={routeLoading}><ExtensionPreview /></Suspense>,
      },
      {
        path: 'community',
        element: <Suspense fallback={routeLoading}><Community /></Suspense>,
      },
      {
        path: 'hygiene',
        element: <Suspense fallback={routeLoading}><HygieneScore /></Suspense>,
      },
    ],
  },
  
  // Legacy routes - redirect to new structure
  {
    path: '/dashboard',
    element: <Navigate to="/app/dashboard" replace />,
  },
  {
    path: '/profile',
    element: <Navigate to="/app/profile" replace />,
  },
  {
    path: '/settings',
    element: <Navigate to="/app/settings" replace />,
  },
  {
    path: '/achievements',
    element: <Navigate to="/app/achievements" replace />,
  },
  {
    path: '/report',
    element: <Navigate to="/app/report" replace />,
  },
  {
    path: '/sandbox',
    element: <Navigate to="/app/sandbox" replace />,
  },
  
  // Auth routes
  {
    path: '/auth',
    element: <ThemeProvider><AuthProvider><Suspense fallback={routeLoading}><Auth /></Suspense></AuthProvider></ThemeProvider>,
  },
  
  // Admin routes
  {
    path: '/admin/login',
    element: <ThemeProvider><AuthProvider><Suspense fallback={routeLoading}><FirebaseAdminLogin /></Suspense></AuthProvider></ThemeProvider>,
  },
  {
    path: '/admin/register',
    element: <Navigate to="/admin/login" replace />,
  },
  {
    path: '/admin/*',
    element: <ThemeProvider><AuthProvider><Suspense fallback={routeLoading}><AdminPanel /></Suspense></AuthProvider></ThemeProvider>,
  },
  
  // Standalone routes
  {
    path: '/timemachine-standalone',
    element: <ThemeProvider><AuthProvider><Suspense fallback={routeLoading}><TimeMachinePage /></Suspense></AuthProvider></ThemeProvider>,
  },
]);
