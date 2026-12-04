import React, { useState, useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { onIdTokenChanged } from 'firebase/auth';
import { auth, hasAdminAccess } from '../config/firebase';
import { useAuth } from '../contexts/FirebaseAuthContext';
import { DEMO_TOKEN_KEY } from '../services/backendApi';
import AdminLayout from './AdminLayout';
import AdminDashboard from './components/AdminDashboard';
import UsersManager from './components/UsersManager';
import PostsManager from './components/PostsManager';
import CommentsManager from './components/CommentsManager';
import TopicsManager from './components/TopicsManager';
import ScamsManager from './components/ScamsManager';
import ReportsManager from './components/ReportsManager';
import AnalyticsManager from './components/AnalyticsManager';
import './styles/kali-theme.css';

const AdminPanel: React.FC = () => {
  const { user: contextUser, isLoading: authLoading } = useAuth();
  const [isLoading, setIsLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    const hasDemoAdmin = Boolean(
      localStorage.getItem(DEMO_TOKEN_KEY) &&
      contextUser &&
      (contextUser.isAdmin || contextUser.role === 'admin' || contextUser.role === 'superadmin')
    );

    if (hasDemoAdmin) {
      setIsAdmin(true);
      setIsLoading(false);
      return;
    }

    const unsubscribe = onIdTokenChanged(auth, async (user) => {
      try {
        setIsAdmin(Boolean(user && hasAdminAccess(await user.getIdTokenResult())));
      } catch {
        setIsAdmin(false);
      } finally {
        setIsLoading(false);
      }
    });

    return unsubscribe;
  }, [contextUser]);

  if (isLoading || authLoading) {
    return (
      <div className="admin-panel" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
        <div className="terminal-loader"></div>
      </div>
    );
  }

  if (!isAdmin) {
    return <Navigate to="/admin/login" replace />;
  }

  return (
    <div className="admin-panel">
      <AdminLayout>
        <Routes>
          <Route path="/" element={<AdminDashboard />} />
          <Route path="/users" element={<UsersManager />} />
          <Route path="/posts" element={<PostsManager />} />
          <Route path="/comments" element={<CommentsManager />} />
          <Route path="/topics" element={<TopicsManager />} />
          <Route path="/scams" element={<ScamsManager />} />
          <Route path="/reports" element={<ReportsManager />} />
          <Route path="/analytics" element={<AnalyticsManager />} />
        </Routes>
      </AdminLayout>
    </div>
  );
};

export default AdminPanel;
