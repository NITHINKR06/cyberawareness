import { useState } from 'react';
import { Link } from 'react-router-dom';
import { PageHeader, Toggle } from './ui';

const POPUPS = [
  {
    domain: 'irctc.co.in',
    word: 'Safe.',
    body: 'Official IRCTC site. No reports from the community.',
    heroClass: 'bg-mint text-mint-ink dark:bg-mint-dark dark:text-mint-ink-dark',
    checks: ['VirusTotal 0/90', 'No reports', '20+ yrs old'],
  },
  {
    domain: 'flipkart-bigsale-offer.shop',
    word: 'Careful.',
    body: 'Uses Flipkart’s name but isn’t linked to Flipkart. The site is 9 days old.',
    heroClass: 'bg-butter text-butter-ink dark:bg-butter-dark dark:text-butter-ink-dark',
    checks: ['VirusTotal 1/90', '2 reports', '9 days old'],
  },
  {
    domain: 'sbi-kyc-update.in',
    word: 'Scam.',
    body: 'Reported for stealing card numbers and OTPs. Don’t type anything here.',
    heroClass: 'bg-rose text-rose-ink dark:bg-rose-dark dark:text-rose-ink-dark',
    checks: ['VirusTotal 7/90', '12 reports', 'PhishTank listed'],
  },
];

export default function ExtensionPreview() {
  const [watching, setWatching] = useState(true);

  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title="Browser extension"
        subline="The toolbar popup in its three moods, and the stop page for reported scam sites."
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
        {POPUPS.map((popup) => (
          <div
            key={popup.domain}
            className="w-full max-w-[360px] bg-surface rounded-3xl shadow-float overflow-hidden dark:bg-surface-dark"
          >
            <div className="flex items-center justify-between px-[18px] py-4">
              <span className="flex items-baseline gap-0.5">
                <span className="font-display text-[20px] font-bold tracking-[-0.03em]">
                  walrus
                </span>
                <span className="w-[7px] h-[7px] rounded-full bg-accent" />
              </span>
              <span className="text-[12px] text-secondary dark:text-secondary-dark">
                {popup.domain}
              </span>
            </div>

            <div className={`mx-2.5 p-[22px] rounded-[18px] flex flex-col gap-2.5 ${popup.heroClass}`}>
              <span className="font-display text-[52px] font-bold leading-[0.95]">
                {popup.word}
              </span>
              <span className="text-[14px] leading-[1.5]">{popup.body}</span>
            </div>

            <div className="px-[18px] py-3.5 flex flex-wrap gap-1.5">
              {popup.checks.map((c) => (
                <span
                  key={c}
                  className="text-[12px] px-2.5 py-1.5 rounded-full bg-ground text-ink dark:bg-line-dark dark:text-ground"
                >
                  {c}
                </span>
              ))}
            </div>

            <div className="px-[18px] pb-[18px] flex gap-2">
              <Link
                to="/app/report"
                className="flex-1 h-11 border border-border rounded-full bg-surface text-[13px] font-semibold text-ink flex items-center justify-center no-underline dark:bg-surface-dark dark:border-line-dark dark:text-ground"
              >
                Report site
              </Link>
              <Link
                to="/app/analyzer"
                className="flex-1 h-11 rounded-full bg-ink text-surface text-[13px] font-semibold flex items-center justify-center no-underline dark:bg-ground dark:text-ink"
              >
                Full check
              </Link>
            </div>

            <div className="flex items-center justify-between px-[18px] py-3 border-t border-line text-[12px] text-secondary dark:border-line-dark dark:text-secondary-dark">
              <span>{watching ? 'Protection active · Live URL checks' : 'Protection paused'}</span>
              <Toggle checked={watching} onChange={setWatching} label="Extension protection" />
            </div>
          </div>
        ))}
      </div>

      <div className="rounded-3xl overflow-hidden bg-surface shadow-float flex flex-col dark:bg-surface-dark">
        <div className="h-12 flex items-center gap-3 px-[18px] bg-[#E4E6EA] dark:bg-line-dark">
          <span className="flex gap-1.5">
            <span className="w-[11px] h-[11px] rounded-full bg-[#C9CDD4]" />
            <span className="w-[11px] h-[11px] rounded-full bg-[#C9CDD4]" />
            <span className="w-[11px] h-[11px] rounded-full bg-[#C9CDD4]" />
          </span>
          <span className="flex-1 h-[30px] rounded-full bg-surface flex items-center px-3.5 text-[13px] text-ink dark:bg-surface-dark dark:text-ground">
            sbi-kyc-update.in/verify
          </span>
        </div>

        <div className="bg-rose p-8 md:p-14 flex flex-wrap items-center gap-12 dark:bg-rose-dark">
          <div className="flex-1 min-w-[280px] flex flex-col gap-4">
            <span className="text-[14px] font-semibold text-rose-ink dark:text-rose-ink-dark">
              WALRUS STOPPED THIS PAGE
            </span>
            <h2 className="font-display text-[44px] md:text-[72px] font-bold leading-[0.95] text-ink dark:text-ground m-0">
              Stop. This isn’t SBI.
            </h2>
            <p className="text-[17px] leading-[1.6] max-w-[560px] text-ink dark:text-ground m-0">
              12 people reported this page this week and PhishTank lists it. It asks for your card
              number and OTP — your bank never does that through a link.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                to="/app/dashboard"
                className="h-[52px] px-7 rounded-full bg-ink text-surface text-[16px] font-semibold inline-flex items-center no-underline dark:bg-ground dark:text-ink"
              >
                Take me back
              </Link>
              <Link
                to="/app/analyzer"
                className="h-[52px] px-[22px] rounded-full bg-surface text-ink text-[15px] font-medium inline-flex items-center no-underline dark:bg-surface-dark dark:text-ground"
              >
                Why was it stopped?
              </Link>
            </div>
          </div>

          <div
            aria-hidden="true"
            className="hidden md:flex w-[220px] h-[220px] rounded-full bg-surface items-center justify-center shrink-0 dark:bg-surface-dark"
          >
            <span className="font-display text-[120px] font-bold text-rose-ink leading-none dark:text-rose-ink-dark">
              !
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
