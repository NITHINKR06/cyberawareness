import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { signInWithEmailAndPassword, signOut } from 'firebase/auth';
import { auth, hasAdminAccess } from '../config/firebase';
import { useAuth } from '../contexts/FirebaseAuthContext';
import { Alert, Button, CodeInput, TextField } from './ui';

const FirebaseAdminLogin: React.FC = () => {
  const { t } = useTranslation();
  const { user: contextUser, demoLogin } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [totpCode, setTotpCode] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isDemoLoading, setIsDemoLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (
      contextUser &&
      (contextUser.isAdmin || contextUser.role === 'admin' || contextUser.role === 'superadmin')
    ) {
      navigate('/admin');
    }
  }, [contextUser, navigate]);

  useEffect(
    () =>
      auth.onAuthStateChanged(async (user) => {
        if (!user) return;
        try {
          if (hasAdminAccess(await user.getIdTokenResult())) navigate('/admin');
        } catch {
          setError(t('admin.loginFailed'));
        }
      }),
    [navigate, t]
  );

  const handleDemoAdminLogin = async () => {
    setIsDemoLoading(true);
    setError('');
    try {
      await demoLogin('admin');
      navigate('/admin');
    } catch (err) {
      const e = err as { message?: string };
      setError(e.message || t('admin.loginFailed'));
    } finally {
      setIsDemoLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setError(t('admin.pleaseEnterBoth'));
      return;
    }

    setIsLoading(true);
    setError('');

    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      if (!hasAdminAccess(await user.getIdTokenResult())) {
        await signOut(auth);
        setError(t('admin.accessDenied', 'This account does not have admin access.'));
        return;
      }

      navigate('/admin');
    } catch (err) {
      const e = err as { code?: string; message?: string };
      let errorMessage = t('admin.loginFailed');
      if (e.code === 'auth/user-not-found') errorMessage = t('admin.noAccountFound');
      else if (e.code === 'auth/wrong-password') errorMessage = t('admin.incorrectPassword');
      else if (e.code === 'auth/invalid-email') errorMessage = t('admin.invalidEmail');
      else if (e.code === 'auth/too-many-requests') errorMessage = t('admin.tooManyRequests');
      else if (e.message) errorMessage = e.message;
      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-ink font-sans text-surface px-6 py-10 flex flex-col items-center justify-center gap-8">
      <div className="flex items-baseline gap-2.5">
        <span className="flex items-baseline gap-0.5">
          <span className="font-display text-[30px] font-bold tracking-[-0.03em]">walrus</span>
          <span className="w-2.5 h-2.5 rounded-full bg-[#7C5CF0]" />
        </span>
        <span className="text-[13px] font-semibold px-2.5 py-1 rounded-full bg-lilac text-lilac-ink">
          Admin
        </span>
      </div>

      <form
        onSubmit={handleSubmit}
        className="w-full max-w-[460px] bg-lilac text-ink rounded-[32px] p-8 md:p-9 flex flex-col gap-[18px]"
      >
        <div className="flex flex-col gap-1.5">
          <h1 className="font-display text-[40px] font-bold tracking-[-0.04em] m-0">
            Staff sign-in
          </h1>
          <p className="text-[14px] text-lilac-ink leading-[1.5] m-0">
            For moderators and admins. Every action you take here is logged.
          </p>
        </div>

        {error && (
          <Alert
            tone={error.toLowerCase().includes('many') ? 'warning' : 'danger'}
            title="Sign-in issue."
          >
            {error}
          </Alert>
        )}

        <TextField
          label="Work email"
          type="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            setError('');
          }}
          placeholder="moderator@walrus.app"
          required
        />

        <TextField
          label="Password"
          type="password"
          value={password}
          onChange={(e) => {
            setPassword(e.target.value);
            setError('');
          }}
          placeholder="••••••••••••"
          autoComplete="current-password"
          required
        />

        <CodeInput
          label="6-digit code from your authenticator"
          value={totpCode}
          onChange={setTotpCode}
        />

        <Button type="submit" size="lg" disabled={isLoading || isDemoLoading}>
          {isLoading ? 'Signing in…' : 'Sign in to admin'}
        </Button>

        <Button
          type="button"
          variant="secondary"
          onClick={handleDemoAdminLogin}
          disabled={isLoading || isDemoLoading}
        >
          {isDemoLoading ? 'Signing in…' : 'Demo admin sign-in'}
        </Button>

        <p className="text-[13px] text-lilac-ink text-center m-0">
          After 5 wrong tries, sign-in pauses for 15 minutes.
        </p>
      </form>

      <div className="flex flex-wrap gap-5 text-[14px]">
        <Link to="/auth" className="text-lilac hover:text-surface no-underline">
          Back to the user app
        </Link>
      </div>
    </div>
  );
};

export default FirebaseAdminLogin;
