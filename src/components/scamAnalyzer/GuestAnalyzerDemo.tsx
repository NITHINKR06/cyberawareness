import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import CheckBar from '../CheckBar';
import { AreaTile } from '../ui';

const SAMPLE_MESSAGE =
  'Dear customer your SBI account will be blocked today. Update KYC: sbi-kyc-update.in';

export default function GuestAnalyzerDemo() {
  const { i18n } = useTranslation();
  const [inputText, setInputText] = useState(SAMPLE_MESSAGE);
  const [checkedText, setCheckedText] = useState<string>(SAMPLE_MESSAGE);

  const currentLang = i18n.language?.slice(0, 2) || 'en';

  const handleGuestCheck = (text: string) => {
    setCheckedText(text);
  };

  const lower = checkedText.toLowerCase();
  const isSuspicious =
    lower.includes('kyc') ||
    lower.includes('blocked') ||
    lower.includes('sbi-kyc') ||
    lower.includes('urgent') ||
    lower.includes('otp') ||
    lower.includes('http');

  return (
    <div className="flex flex-col gap-12 md:gap-14 pb-8">
      <section
        id="check"
        className="flex flex-col gap-7 items-center text-center pt-4 md:pt-6"
      >
        <div className="flex flex-wrap gap-2 justify-center">
          {[
            { code: 'en', label: 'English' },
            { code: 'hi', label: 'हिन्दी' },
            { code: 'kn', label: 'ಕನ್ನಡ' },
          ].map((lang) => (
            <button
              key={lang.code}
              type="button"
              onClick={() => i18n.changeLanguage(lang.code)}
              className={`text-[14px] px-3.5 py-2 rounded-full transition-colors walrus-focus ${
                currentLang === lang.code
                  ? 'bg-ink text-surface font-semibold dark:bg-ground dark:text-ink'
                  : 'bg-surface text-ink hover:bg-line dark:bg-surface-dark dark:text-ground'
              }`}
            >
              {lang.label}
            </button>
          ))}
        </div>

        <h1 className="font-display font-bold text-[44px] sm:text-[68px] md:text-[96px] leading-[0.92] tracking-[-0.04em] max-w-[980px] text-ink dark:text-ground m-0">
          Got a weird message?{' '}
          <span className="text-accent dark:text-accent-dark">Paste it here.</span>
        </h1>

        <p className="text-[17px] md:text-[19px] text-secondary dark:text-secondary-dark max-w-[640px] leading-[1.5] m-0">
          WALRUS tells you in seconds if an SMS, link, email or call is a scam — and teaches you
          to spot the next one yourself. Free, no account needed.
        </p>

        <div className="w-full max-w-[860px]">
          <CheckBar
            size="hero"
            value={inputText}
            onChange={setInputText}
            onSubmit={handleGuestCheck}
            placeholder="Dear customer your SBI account will be blocked today. Update KYC: sbi-kyc-update.in"
          />
        </div>

        <div
          className={`w-full max-w-[860px] flex flex-wrap items-center gap-4 rounded-4xl px-6 md:px-7 py-6 text-left ${
            isSuspicious
              ? 'bg-rose text-ink dark:bg-rose-dark dark:text-ground'
              : 'bg-mint text-ink dark:bg-mint-dark dark:text-ground'
          }`}
        >
          <span
            className={`font-display text-[44px] md:text-[52px] font-bold leading-none ${
              isSuspicious
                ? 'text-rose-ink dark:text-rose-ink-dark'
                : 'text-mint-ink dark:text-mint-ink-dark'
            }`}
          >
            {isSuspicious ? 'Scam.' : 'Safe.'}
          </span>
          <span className="flex-1 min-w-[240px] text-[15px] leading-[1.55]">
            {isSuspicious
              ? 'Fake SBI domain made 3 days ago, “blocked today” pressure, and 12 community reports. Don’t tap the link.'
              : 'No known scam signals found in this sample. Still, never share an OTP or PIN.'}
          </span>
          <Link
            to="/auth"
            className="text-[14px] font-semibold text-ink hover:text-accent no-underline dark:text-ground"
          >
            Save to history →
          </Link>
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <AreaTile
          area="check"
          kicker="CHECK"
          title="Ask before you tap"
          as="link"
          to="/analyzer"
          hero
          cta={<span className="text-[15px] font-semibold">Try the checker →</span>}
        >
          Messages, links, emails, numbers and screenshots — checked by AI, VirusTotal, PhishTank
          and community reports.
        </AreaTile>

        <AreaTile
          area="learn"
          kicker="LEARN"
          title="Five-minute lessons"
          as="link"
          to="/modules"
          hero
          cta={<span className="text-[15px] font-semibold">Start learning →</span>}
        >
          A route from scam basics to UPI tricks, with quizzes, streaks and stamps to keep you
          going.
        </AreaTile>

        <AreaTile
          area="community"
          kicker="REPORT"
          title="Tell us, warn others"
          as="link"
          to="/app/report"
          hero
          cta={<span className="text-[15px] font-semibold">Report a scam →</span>}
        >
          File a report in four minutes, get a PDF for the police and track it like a parcel.
        </AreaTile>
      </section>

      <section className="bg-ink text-surface rounded-[32px] p-8 md:p-12 flex flex-wrap items-center gap-8 dark:bg-[#14161A]">
        <div className="flex-1 min-w-[280px] flex flex-col gap-3">
          <span className="font-display text-[44px] md:text-[64px] font-bold leading-none tracking-[-0.04em]">
            ₹10,319 crore
          </span>
          <span className="text-[16px] md:text-[17px] text-[#C9CDD4] leading-[1.5]">
            lost to digital fraud in India in 2022. Most of it started with one message that looked
            normal.
          </span>
        </div>

        <div className="flex-1 min-w-[260px] flex flex-col gap-3">
          <span className="text-[16px] leading-[1.5]">
            Keep WALRUS with you: add the browser extension for warnings as you browse, or install
            the app on your phone.
          </span>
          <div className="flex flex-wrap gap-2">
            <Link
              to="/app/analyzer"
              className="h-12 px-[22px] rounded-full bg-surface text-ink inline-flex items-center text-[15px] font-semibold no-underline hover:opacity-90"
            >
              Add to Chrome
            </Link>
            <Link
              to="/modules"
              className="h-12 px-[22px] rounded-full border border-secondary text-surface inline-flex items-center text-[15px] font-semibold no-underline hover:bg-white/10"
            >
              Install on phone
            </Link>
          </div>
        </div>
      </section>

      <footer className="flex flex-wrap items-center justify-between gap-4 text-[14px] text-secondary dark:text-secondary-dark border-t border-border dark:border-line-dark pt-6">
        <span>
          Lost money? Call <b className="text-ink dark:text-ground">1930</b> or file at
          cybercrime.gov.in
        </span>
        <span>WALRUS · Web App for Learning, Reporting & Understanding Security</span>
      </footer>
    </div>
  );
}
