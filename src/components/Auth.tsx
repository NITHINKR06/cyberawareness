import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/FirebaseAuthContext';
import { useTranslation } from 'react-i18next';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { validateUsername, validateEmail, validatePassword } from '../utils/validationTest';
import { Alert, Button, Tabs, TextField } from './ui';

export default function Auth() {
  const [searchParams, setSearchParams] = useSearchParams();
  const isLogin = searchParams.get('mode') !== 'register';
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [username, setUsername] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [validationErrors, setValidationErrors] = useState<Record<string, string[]>>({});
  const [demoLoadingRole, setDemoLoadingRole] = useState<'user' | 'admin' | null>(null);

  const { user, login, demoLogin, register } = useAuth();
  const { i18n } = useTranslation();
  const navigate = useNavigate();

  useEffect(() => {
    if (user) {
      navigate(
        user.isAdmin || user.role === 'admin' || user.role === 'superadmin'
          ? '/admin'
          : '/app/dashboard'
      );
    }
  }, [user, navigate]);

  const handleModeChange = (mode: string) => {
    setSearchParams((params) => {
      const next = new URLSearchParams(params);
      if (mode === 'register') next.set('mode', 'register');
      else next.delete('mode');
      return next;
    });
    setError('');
    setSuccess('');
    setValidationErrors({});
  };

  const handleDemoLogin = async (role: 'user' | 'admin') => {
    setError('');
    setSuccess('');
    setDemoLoadingRole(role);
    try {
      await demoLogin(role);
      navigate(role === 'admin' ? '/admin' : '/app/dashboard');
    } catch (err) {
      const e = err as { message?: string };
      setError(e.message || 'Demo login failed. Please try again.');
    } finally {
      setDemoLoadingRole(null);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setValidationErrors({});
    setIsLoading(true);

    try {
      if (isLogin) {
        const emailValidation = validateEmail(email);
        if (!emailValidation.isValid) {
          setValidationErrors({ email: emailValidation.errors });
          return;
        }
        await login(email, password);
      } else {
        const usernameValidation = validateUsername(username);
        const emailValidation = validateEmail(email);
        const passwordValidation = validatePassword(password);
        const errors: Record<string, string[]> = {};
        if (!usernameValidation.isValid) errors.username = usernameValidation.errors;
        if (!emailValidation.isValid) errors.email = emailValidation.errors;
        if (!passwordValidation.isValid) errors.password = passwordValidation.errors;
        if (Object.keys(errors).length > 0) {
          setValidationErrors(errors);
          return;
        }
        await register(username, email, password);
        setSuccess(
          'Account created. Please check your email to verify your address before signing in.'
        );
      }
    } catch (err) {
      const e = err as { message?: string };
      setError(e.message || 'Authentication failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const isRateLimited =
    error.toLowerCase().includes('too many') || error.toLowerCase().includes('rate');

  return (
    <div className="min-h-screen bg-ground font-sans text-ink p-4 md:p-6 flex flex-wrap items-stretch gap-6 dark:bg-ground-dark dark:text-ground">
      <section
        aria-hidden="true"
        className="hidden lg:flex flex-1 basis-[480px] min-h-[560px] bg-sky rounded-[32px] p-10 flex-col justify-between gap-8 overflow-hidden dark:bg-sky-dark"
      >
        <span className="flex items-baseline gap-0.5">
          <span className="font-display text-[30px] font-bold tracking-[-0.03em]">walrus</span>
          <span className="w-2.5 h-2.5 rounded-full bg-accent dark:bg-accent-dark" />
        </span>

        <div className="relative h-[300px]">
          <div className="absolute left-0 top-10 w-[280px] -rotate-6 bg-mint rounded-3xl p-[22px] flex flex-col gap-1.5 dark:bg-mint-dark">
            <span className="font-display text-[40px] font-bold leading-none text-mint-ink dark:text-mint-ink-dark">
              Safe.
            </span>
            <span className="text-[13px] text-ink dark:text-ground">irctc.co.in</span>
          </div>
          <div className="absolute left-[150px] top-0 w-[280px] rotate-4 bg-butter rounded-3xl p-[22px] flex flex-col gap-1.5 dark:bg-butter-dark">
            <span className="font-display text-[40px] font-bold leading-none text-butter-ink dark:text-butter-ink-dark">
              Careful.
            </span>
            <span className="text-[13px] text-ink dark:text-ground">+91 98xxx xx210</span>
          </div>
          <div className="absolute left-20 top-[150px] w-[300px] -rotate-2 bg-rose rounded-3xl p-[22px] flex flex-col gap-1.5 shadow-float dark:bg-rose-dark">
            <span className="font-display text-[40px] font-bold leading-none text-rose-ink dark:text-rose-ink-dark">
              Scam.
            </span>
            <span className="text-[13px] text-ink dark:text-ground">
              “Your KYC is pending. Update now…”
            </span>
          </div>
        </div>

        <p className="font-display text-[44px] font-bold leading-none tracking-[-0.04em] m-0">
          Ask before
          <br />
          you tap.
        </p>
      </section>

      <section className="flex-1 basis-[420px] flex items-center justify-center py-6">
        <form
          onSubmit={handleSubmit}
          className="w-full max-w-[420px] flex flex-col gap-[18px]"
        >
          <Tabs
            variant="segmented"
            ariaLabel="Account mode"
            value={isLogin ? 'signin' : 'register'}
            onChange={handleModeChange}
            items={[
              { id: 'signin', label: 'Sign in' },
              { id: 'register', label: 'Create account' },
            ]}
          />

          <h1 className="font-display text-[40px] font-bold tracking-[-0.04em] m-0">
            {isLogin ? 'Welcome back' : 'Join WALRUS'}
          </h1>

          {error && (
            <Alert
              tone={isRateLimited ? 'warning' : 'danger'}
              title={isRateLimited ? 'Too many attempts.' : 'Sign-in issue.'}
            >
              {error}
            </Alert>
          )}

          {success && (
            <Alert tone="success" title="Check your email.">
              {success}
            </Alert>
          )}

          {!isLogin && (
            <TextField
              label="Username"
              value={username}
              onChange={(e) => {
                setUsername(e.target.value);
                if (validationErrors.username) {
                  setValidationErrors((prev) => ({ ...prev, username: [] }));
                }
              }}
              placeholder="e.g. asharao"
              error={validationErrors.username?.[0]}
              required
            />
          )}

          <TextField
            label="Email"
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (validationErrors.email) {
                setValidationErrors((prev) => ({ ...prev, email: [] }));
              }
            }}
            placeholder="you@example.com"
            error={validationErrors.email?.[0]}
            required
          />

          <div className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between">
              <span className="text-[14px] font-semibold text-ink dark:text-ground">
                Password
              </span>
              {isLogin && (
                <Link
                  to="/analyzer"
                  className="text-[13px] text-ink hover:text-accent dark:text-ground"
                >
                  Forgot it?
                </Link>
              )}
            </div>
            <input
              type="password"
              aria-label="Password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (validationErrors.password) {
                  setValidationErrors((prev) => ({ ...prev, password: [] }));
                }
              }}
              placeholder="At least 8 characters"
              required
              className="w-full h-[52px] px-4 rounded-input border border-border bg-surface text-[16px] text-ink focus:outline-none focus:border-accent focus:ring-[3px] focus:ring-accent/20 dark:bg-surface-dark dark:border-line-dark dark:text-ground"
            />
            {validationErrors.password?.[0] && (
              <span className="text-[12px] text-[#C0262D]">{validationErrors.password[0]}</span>
            )}
          </div>

          <Button type="submit" size="lg" disabled={isLoading || demoLoadingRole !== null}>
            {isLoading ? 'Please wait…' : isLogin ? 'Sign in' : 'Create my account'}
          </Button>

          <div className="flex items-center gap-3 text-[13px] text-secondary dark:text-secondary-dark">
            <span className="flex-1 h-px bg-border dark:bg-line-dark" />
            <span>or</span>
            <span className="flex-1 h-px bg-border dark:bg-line-dark" />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <Button
              type="button"
              variant="secondary"
              onClick={() => handleDemoLogin('user')}
              disabled={isLoading || demoLoadingRole !== null}
            >
              {demoLoadingRole === 'user' ? 'Signing in…' : 'Demo user'}
            </Button>
            <Button
              type="button"
              variant="secondary"
              onClick={() => handleDemoLogin('admin')}
              disabled={isLoading || demoLoadingRole !== null}
            >
              {demoLoadingRole === 'admin' ? 'Signing in…' : 'Demo admin'}
            </Button>
          </div>

          <Link
            to="/analyzer"
            className="self-center text-[14px] font-medium text-ink hover:text-accent no-underline dark:text-ground"
          >
            Try it first, no account needed →
          </Link>

          <div className="flex justify-center gap-3 text-[13px] text-secondary dark:text-secondary-dark">
            {[
              { code: 'en', label: 'English' },
              { code: 'hi', label: 'हिन्दी' },
              { code: 'kn', label: 'ಕನ್ನಡ' },
            ].map((lang) => (
              <button
                key={lang.code}
                type="button"
                onClick={() => i18n.changeLanguage(lang.code)}
                className="hover:text-ink dark:hover:text-ground"
              >
                {lang.label}
              </button>
            ))}
          </div>
        </form>
      </section>
    </div>
  );
}
