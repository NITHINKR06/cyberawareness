import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../contexts/ThemeContext';
import { useAuth } from '../contexts/FirebaseAuthContext';
import { toastService } from '../utils/toast';
import { Button, Card, FilterChip, Modal, Tabs, Toggle } from './ui';

interface ToggleState {
  emailUpdates: boolean;
  pushAlerts: boolean;
  weeklyDigest: boolean;
  usageAnalytics: boolean;
  researchShare: boolean;
}

const SECTIONS = [
  'Look and language',
  'Notifications',
  'Privacy',
  'Extension and app',
  'Account',
] as const;

type SectionName = (typeof SECTIONS)[number];

const LANGUAGES = [
  { code: 'en', label: 'English', note: '' },
  { code: 'hi', label: 'हिन्दी', note: '' },
  { code: 'kn', label: 'ಕನ್ನಡ', note: '' },
  { code: 'te', label: 'తెలుగు', note: 'soon' },
  { code: 'ta', label: 'தமிழ்', note: 'soon' },
];

export default function Settings() {
  const { i18n } = useTranslation();
  const { theme, setTheme } = useTheme();
  const { logout, deleteAccount } = useAuth();
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState<SectionName>(SECTIONS[0]);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const sectionRefs = useRef<Record<string, HTMLDivElement | null>>({});

  const [toggles, setToggles] = useState<ToggleState>(() => {
    try {
      const saved = localStorage.getItem('walrus_settings_toggles');
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore
    }
    return {
      emailUpdates: true,
      pushAlerts: true,
      weeklyDigest: false,
      usageAnalytics: true,
      researchShare: false,
    };
  });

  useEffect(() => {
    localStorage.setItem('walrus_settings_toggles', JSON.stringify(toggles));
  }, [toggles]);

  const currentLang = i18n.language?.slice(0, 2) || 'en';

  const flipToggle = (key: keyof ToggleState) => {
    setToggles((prev) => ({ ...prev, [key]: !prev[key] }));
    toastService.success('Preference saved.');
  };

  const handleSectionClick = (sec: SectionName) => {
    setActiveSection(sec);
    sectionRefs.current[sec]?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleDeleteAccount = async () => {
    setIsDeleting(true);
    try {
      await deleteAccount();
      setShowDeleteModal(false);
      toastService.success('Your account has been deleted.');
      navigate('/auth');
    } catch (err: unknown) {
      toastService.error(
        err instanceof Error ? err.message : 'Could not delete account. Please try again.'
      );
    } finally {
      setIsDeleting(false);
    }
  };

  const handleLogout = async () => {
    try {
      await logout();
      toastService.success('Logged out.');
      navigate('/auth');
    } catch {
      toastService.error('Could not log out.');
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <nav aria-label="Settings sections" className="lg:col-span-3 flex flex-col gap-1 lg:sticky lg:top-6">
        <h2 className="font-display text-[30px] md:text-[34px] font-bold text-ink dark:text-ground m-0 mb-4">
          Settings
        </h2>
        {SECTIONS.map((sec) => (
          <button
            key={sec}
            type="button"
            onClick={() => handleSectionClick(sec)}
            className={`min-h-[44px] px-3.5 rounded-row text-left text-[14px] transition-colors walrus-focus ${
              activeSection === sec
                ? 'bg-surface font-semibold text-ink dark:bg-surface-dark dark:text-ground'
                : 'text-ink hover:bg-surface/60 dark:text-ground'
            }`}
          >
            {sec}
          </button>
        ))}
      </nav>

      <div className="lg:col-span-9 flex flex-col gap-4">
        <div
          ref={(el) => {
            sectionRefs.current['Look and language'] = el;
          }}
          className="scroll-mt-6"
        >
          <Card title="Look and language" className="p-7 gap-5">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-col gap-0.5">
                <b className="text-[15px] font-semibold text-ink dark:text-ground">Theme</b>
                <span className="text-[13px] text-secondary dark:text-secondary-dark">
                  Dark mode keeps the same pastel areas, dimmed.
                </span>
              </div>
              <Tabs
                variant="segmented"
                ariaLabel="Theme"
                value={theme}
                onChange={(val) => setTheme(val as 'light' | 'dark' | 'system')}
                items={[
                  { id: 'light', label: 'Light' },
                  { id: 'dark', label: 'Dark' },
                  { id: 'system', label: 'System' },
                ]}
              />
            </div>

            <div className="border-t border-line pt-5 flex flex-col gap-2.5 dark:border-line-dark">
              <b className="text-[15px] font-semibold text-ink dark:text-ground">Language</b>
              <div className="flex flex-wrap gap-2">
                {LANGUAGES.map((lang) => (
                  <FilterChip
                    key={lang.code}
                    selected={currentLang === lang.code}
                    disabled={Boolean(lang.note)}
                    onClick={() => {
                      if (!lang.note) {
                        i18n.changeLanguage(lang.code);
                        toastService.success(`Language changed to ${lang.label}.`);
                      }
                    }}
                  >
                    <span>{lang.label}</span>
                    {lang.note && (
                      <span className="ml-1.5 text-[11px] text-secondary">· {lang.note}</span>
                    )}
                  </FilterChip>
                ))}
              </div>
            </div>
          </Card>
        </div>

        <div
          ref={(el) => {
            sectionRefs.current['Notifications'] = el;
          }}
          className="scroll-mt-6"
        >
          <Card title="Notifications" className="p-7">
            <Toggle
              label="Email updates"
              description="Report status changes and weekly tips"
              checked={toggles.emailUpdates}
              onChange={() => flipToggle('emailUpdates')}
            />
            <Toggle
              label="Push notifications"
              description="Alerts when a check finishes"
              checked={toggles.pushAlerts}
              onChange={() => flipToggle('pushAlerts')}
            />
            <Toggle
              label="Weekly scam digest"
              description="The top 5 scams people reported this week"
              checked={toggles.weeklyDigest}
              onChange={() => flipToggle('weeklyDigest')}
            />
          </Card>
        </div>

        <div
          ref={(el) => {
            sectionRefs.current['Privacy'] = el;
          }}
          className="scroll-mt-6"
        >
          <Card title="Privacy" className="p-7">
            <Toggle
              label="Usage analytics"
              description="Help improve WALRUS with anonymous usage data"
              checked={toggles.usageAnalytics}
              onChange={() => flipToggle('usageAnalytics')}
            />
            <Toggle
              label="Share data for research"
              description="Anonymized scam samples for model training"
              checked={toggles.researchShare}
              onChange={() => flipToggle('researchShare')}
            />
          </Card>
        </div>

        <div
          ref={(el) => {
            sectionRefs.current['Extension and app'] = el;
          }}
          className="scroll-mt-6"
        >
          <section className="bg-sky rounded-3xl p-7 flex flex-wrap items-center gap-4 dark:bg-sky-dark">
            <div className="flex-1 min-w-[260px] flex flex-col gap-1">
              <h2 className="font-display text-[22px] font-bold text-ink dark:text-ground m-0">
                Browser extension
              </h2>
              <span className="text-[14px] text-sky-ink dark:text-sky-ink-dark">
                Real-time URL protection · Manage extension preview
              </span>
            </div>
            <Link
              to="/app/extension"
              className="h-11 px-5 rounded-full bg-surface text-ink text-[14px] font-semibold inline-flex items-center no-underline hover:opacity-90 dark:bg-surface-dark dark:text-ground walrus-focus"
            >
              Manage
            </Link>
          </section>
        </div>

        <div
          ref={(el) => {
            sectionRefs.current['Account'] = el;
          }}
          className="scroll-mt-6 flex flex-col gap-4"
        >
          <section className="border-2 border-border rounded-3xl p-7 flex flex-wrap items-center gap-4 dark:border-line-dark">
            <div className="flex-1 min-w-[260px] flex flex-col gap-1">
              <h2 className="font-display text-[22px] font-bold text-ink dark:text-ground m-0">
                Sign out
              </h2>
              <span className="text-[14px] text-secondary dark:text-secondary-dark">
                Sign out of your WALRUS session on this device.
              </span>
            </div>
            <Button variant="secondary" size="sm" onClick={handleLogout}>
              Log out
            </Button>
          </section>

          <section className="border-2 border-rose rounded-3xl p-7 flex flex-wrap items-center gap-4 dark:border-rose-dark">
            <div className="flex-1 min-w-[260px] flex flex-col gap-1">
              <h2 className="font-display text-[22px] font-bold text-ink dark:text-ground m-0">
                Delete account
              </h2>
              <span className="text-[14px] text-secondary dark:text-secondary-dark">
                Removes your points, stamps and history. Your filed reports stay with the police.
              </span>
            </div>
            <Button variant="destructive" size="sm" onClick={() => setShowDeleteModal(true)}>
              Delete account…
            </Button>
          </section>
        </div>
      </div>

      <Modal
        open={showDeleteModal}
        onClose={() => !isDeleting && setShowDeleteModal(false)}
        title="Delete your account?"
        description="Your points, stamps and history go for good. Filed reports stay with the police."
        actions={
          <>
            <Button
              variant="secondary"
              disabled={isDeleting}
              onClick={() => setShowDeleteModal(false)}
            >
              Keep account
            </Button>
            <Button variant="destructive" disabled={isDeleting} onClick={handleDeleteAccount}>
              {isDeleting ? 'Deleting…' : 'Delete'}
            </Button>
          </>
        }
      />
    </div>
  );
}
