import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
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
];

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
  const { logout } = useAuth();
  const [activeSection, setActiveSection] = useState(SECTIONS[0]);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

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
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <nav aria-label="Settings sections" className="lg:col-span-3 flex flex-col gap-1">
        <h1 className="font-display text-[36px] md:text-[40px] font-bold text-ink dark:text-ground m-0 mb-4">
          Settings
        </h1>
        {SECTIONS.map((sec) => (
          <button
            key={sec}
            type="button"
            onClick={() => setActiveSection(sec)}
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

        <Card title="Notifications and privacy" className="p-7">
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

        <section className="bg-sky rounded-3xl p-7 flex flex-wrap items-center gap-4 dark:bg-sky-dark">
          <div className="flex-1 min-w-[260px] flex flex-col gap-1">
            <h2 className="font-display text-[22px] font-bold text-ink dark:text-ground m-0">
              Browser extension
            </h2>
            <span className="text-[14px] text-sky-ink dark:text-sky-ink-dark">
              Connected in Chrome · 41 sites checked today
            </span>
          </div>
          <Link
            to="/app/extension"
            className="h-11 px-5 rounded-full bg-surface text-ink text-[14px] font-semibold inline-flex items-center no-underline hover:opacity-90 dark:bg-surface-dark dark:text-ground walrus-focus"
          >
            Manage
          </Link>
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

      <Modal
        open={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        title="Delete your account?"
        description="Your points, stamps and history go for good. Filed reports stay with the police."
        actions={
          <>
            <Button variant="secondary" onClick={() => setShowDeleteModal(false)}>
              Keep account
            </Button>
            <Button
              variant="destructive"
              onClick={() => {
                setShowDeleteModal(false);
                logout();
              }}
            >
              Delete
            </Button>
          </>
        }
      />
    </div>
  );
}
