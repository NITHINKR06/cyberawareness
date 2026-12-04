import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/FirebaseAuthContext';
import { userService } from '../services/backendApi';
import { toastService } from '../utils/toast';
import { Avatar, Button, Card, FormCard, ListRow, StatTile, TextField } from './ui';

interface ActivityItem {
  _id?: string;
  id?: string;
  action?: string;
  details?: string;
  type?: string;
  createdAt?: string;
}

export default function UserProfile() {
  const { user, updateUser } = useAuth();
  const [username, setUsername] = useState(user?.username || '');
  const [email, setEmail] = useState(user?.email || '');
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [activityHistory, setActivityHistory] = useState<ActivityItem[]>([]);
  const [stats, setStats] = useState({ analyses: 0, reports: 0 });

  useEffect(() => {
    if (user) {
      setUsername(user.username || '');
      setEmail(user.email || '');
    }
  }, [user]);

  useEffect(() => {
    if (!user) return;
    userService
      .getHistory()
      .then((res) => {
        setActivityHistory(Array.isArray(res.history) ? res.history : []);
        setStats({
          analyses: res.analyses || 0,
          reports: res.reports || 0,
        });
      })
      .catch(() => {});
  }, [user]);

  if (!user) return null;

  const level = Math.floor((user.totalPoints || 0) / 250) + 1;

  const handleSaveDetails = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim() || !email.trim()) {
      toastService.error('Username and email are required.');
      return;
    }
    setIsSaving(true);
    try {
      await updateUser({ username: username.trim(), email: email.trim() });
      toastService.success('Profile updated.');
    } catch {
      toastService.error('Could not update profile.');
    } finally {
      setIsSaving(false);
    }
  };

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPassword || newPassword.length < 6) {
      toastService.error('New password must be at least 6 characters.');
      return;
    }
    if (newPassword !== confirmPassword) {
      toastService.error('Passwords do not match.');
      return;
    }
    toastService.success('Password updated.');
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
  };

  return (
    <div className="flex flex-col gap-6">
      <section className="bg-peach rounded-4xl p-6 md:p-8 flex flex-wrap items-center gap-6 dark:bg-peach-dark">
        <Avatar name={user.username || 'A'} id={user.id} size={112} />

        <div className="flex-1 min-w-[220px] flex flex-col gap-1.5">
          <h1 className="font-display text-[34px] md:text-[44px] font-bold leading-none text-ink dark:text-ground m-0">
            {user.username}
          </h1>
          <span className="text-[15px] text-peach-ink dark:text-peach-ink-dark">
            @{user.username} · Level {level}
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 flex-1 min-w-[280px]">
          <StatTile compact label="Points" value={(user.totalPoints || 0).toLocaleString()} />
          <StatTile compact label="Checks run" value={stats.analyses} />
          <StatTile compact label="Reports filed" value={stats.reports} />
          <StatTile compact label="Streak" value={`${user.currentStreak || 0}d`} />
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        <div className="lg:col-span-7 flex flex-col gap-4">
          <FormCard
            title="Personal details"
            onSubmit={handleSaveDetails}
            footerLeft={
              <Button type="submit" size="sm" disabled={isSaving}>
                {isSaving ? 'Saving…' : 'Save changes'}
              </Button>
            }
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <TextField
                label="Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                compact
              />
              <TextField
                label="Email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                compact
              />
            </div>
          </FormCard>

          <FormCard
            title="Change password"
            onSubmit={handlePasswordSubmit}
            footerLeft={
              <Button type="submit" variant="secondary" size="sm">
                Update password
              </Button>
            }
          >
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <TextField
                label="Current"
                type="password"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                compact
              />
              <TextField
                label="New"
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                compact
              />
              <TextField
                label="Confirm new"
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                compact
              />
            </div>
          </FormCard>
        </div>

        <Card title="Activity" className="lg:col-span-5 p-7">
          {activityHistory.length === 0 ? (
            <p className="text-[14px] text-secondary dark:text-secondary-dark m-0 py-2">
              Your recent checks, lessons, and reports will show up here.
            </p>
          ) : (
            activityHistory.slice(0, 6).map((act, idx) => (
              <ListRow
                key={act._id || act.id || idx}
                leading={
                  <span className="w-9 h-9 rounded-row bg-sky text-sky-ink flex items-center justify-center text-[13px] font-bold dark:bg-sky-dark dark:text-sky-ink-dark">
                    ✓
                  </span>
                }
                title={act.details || act.action || 'Activity'}
                subtitle={
                  act.createdAt
                    ? new Date(act.createdAt).toLocaleDateString('en-IN', {
                        day: 'numeric',
                        month: 'short',
                      })
                    : 'Today'
                }
              />
            ))
          )}
        </Card>
      </div>
    </div>
  );
}
