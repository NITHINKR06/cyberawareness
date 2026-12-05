import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { AnalysisResult } from './scamAnalyzer/types';
import GuestAnalyzerDemo from './scamAnalyzer/GuestAnalyzerDemo';
import TextAnalyzer from './scamAnalyzer/TextAnalyzer';
import UrlAnalyzer from './scamAnalyzer/UrlAnalyzer';
import VerdictCard, { VerdictType } from './scamAnalyzer/VerdictCard';
import { Card, Chip, EmptyState, PageHeader, Tabs, ThoughtLine, ThoughtLineStatus } from './ui';
import { userService } from '../services/backendApi';

const STORAGE_KEYS = {
  RESULT: 'scamAnalyzer_result',
  ERROR: 'scamAnalyzer_error',
  ANALYSIS_TYPE: 'scamAnalyzer_analysisType',
  ACTIVE_TAB: 'scamAnalyzer_activeTab',
};

interface HistoryEntry {
  _id?: string;
  id?: string;
  target?: string;
  details?: string;
  type?: string;
  verdict?: string;
  createdAt?: string;
}

function mapResultToVerdict(result: AnalysisResult): {
  verdict: VerdictType;
  score: number;
  reasons: string[];
  sources: string[];
} {
  const rawScore = Number(result.threatScore ?? result.confidence ?? 0);
  const score10 = rawScore > 10 ? rawScore / 10 : rawScore;
  const threatLevel = (result.threatLevel || '').toLowerCase();
  const verdictText = (result.verdict || '').toLowerCase();

  let verdict: VerdictType = 'safe';
  if (
    threatLevel === 'dangerous' ||
    verdictText.includes('scam') ||
    verdictText.includes('danger') ||
    score10 >= 7
  ) {
    verdict = 'scam';
  } else if (
    threatLevel === 'suspicious' ||
    verdictText.includes('suspicious') ||
    verdictText.includes('warn') ||
    score10 >= 4
  ) {
    verdict = 'careful';
  }

  const reasons =
    (result.indicators && result.indicators.length > 0 ? result.indicators : null) ||
    (result.recommendations && result.recommendations.length > 0 ? result.recommendations : null) || [
      result.reasoning || result.summary || result.verdict || 'Analysis completed.',
    ];

  const sources = ['AI model', 'Patterns'];
  if (result.source) sources.push(result.source);

  return { verdict, score: score10, reasons, sources };
}

export default function ScamAnalyzer({ showGuestDemo = false }: { showGuestDemo?: boolean }) {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const [activeTab, setActiveTab] = useState<'text' | 'url' | 'image'>(() => {
    const tabParam = searchParams.get('tab');
    if (tabParam === 'url' || tabParam === 'image' || tabParam === 'text') return tabParam;
    const saved = localStorage.getItem(STORAGE_KEYS.ACTIVE_TAB);
    return (saved as 'text' | 'url' | 'image') || 'text';
  });

  const [result, setResult] = useState<AnalysisResult | null>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.RESULT);
    return saved ? JSON.parse(saved) : null;
  });

  const [error, setError] = useState<string | null>(() => localStorage.getItem(STORAGE_KEYS.ERROR));
  const [analysisType, setAnalysisType] = useState<'text' | 'url' | null>(
    () => localStorage.getItem(STORAGE_KEYS.ANALYSIS_TYPE) as 'text' | 'url' | null
  );
  const [historyFilter, setHistoryFilter] = useState<'all' | 'scam' | 'safe'>('all');
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const thoughtStatus: ThoughtLineStatus = isAnalyzing
    ? 'thinking'
    : error
      ? 'error'
      : result
        ? 'done'
        : 'idle';

  const thoughtSteps =
    activeTab === 'url'
      ? [
          'Resolving URL & domain info',
          'Inspecting SSL & security headers',
          'Checking threat databases',
          'Generating AI verdict',
        ]
      : [
          'Scanning message patterns',
          'Checking phishing & UPI indicators',
          'Running AI analysis',
          'Preparing verdict',
        ];

  useEffect(() => {
    if (result) localStorage.setItem(STORAGE_KEYS.RESULT, JSON.stringify(result));
    else localStorage.removeItem(STORAGE_KEYS.RESULT);
  }, [result]);

  useEffect(() => {
    if (error) localStorage.setItem(STORAGE_KEYS.ERROR, error);
    else localStorage.removeItem(STORAGE_KEYS.ERROR);
  }, [error]);

  useEffect(() => {
    if (analysisType) localStorage.setItem(STORAGE_KEYS.ANALYSIS_TYPE, analysisType);
    else localStorage.removeItem(STORAGE_KEYS.ANALYSIS_TYPE);
  }, [analysisType]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.ACTIVE_TAB, activeTab);
  }, [activeTab]);

  useEffect(() => {
    if (showGuestDemo) return;
    userService
      .getHistory()
      .then((res) => setHistory(Array.isArray(res.history) ? res.history : []))
      .catch(() => setHistory([]));
  }, [showGuestDemo, result]);

  if (showGuestDemo) {
    return <GuestAnalyzerDemo />;
  }

  const handleTextAnalysisComplete = (analysisResult: AnalysisResult) => {
    setResult(analysisResult);
    setAnalysisType('text');
    setError(null);
  };

  const handleUrlAnalysisComplete = (analysisResult: AnalysisResult) => {
    setResult(analysisResult);
    setAnalysisType('url');
    setError(null);
  };

  const handleError = (errorMessage: string) => {
    setError(errorMessage);
    setResult(null);
    setAnalysisType(null);
  };

  const mapped = result ? mapResultToVerdict(result) : null;

  const filteredHistory = history.filter((item) => {
    if (historyFilter === 'all') return true;
    const v = (item.verdict || '').toLowerCase();
    if (historyFilter === 'scam') return v.includes('scam') || v.includes('high');
    return v.includes('safe') || v.includes('low');
  });

  return (
    <div className="flex flex-col gap-5">
      <PageHeader title="Is this a scam?" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        <section className="lg:col-span-5 bg-sky rounded-3xl p-6 flex flex-col gap-4 dark:bg-sky-dark">
          <Tabs
            variant="pills"
            ariaLabel="What are you checking?"
            value={activeTab}
            onChange={(val) => setActiveTab(val as 'text' | 'url' | 'image')}
            items={[
              { id: 'text', label: 'Message' },
              { id: 'url', label: 'Link' },
              { id: 'image', label: 'Screenshot' },
            ]}
          />

          <div className="bg-surface rounded-2xl p-4 dark:bg-surface-dark">
            {activeTab === 'url' ? (
              <UrlAnalyzer
                onAnalysisComplete={handleUrlAnalysisComplete}
                onError={handleError}
                onLoadingChange={setIsAnalyzing}
              />
            ) : (
              <TextAnalyzer
                onAnalysisComplete={handleTextAnalysisComplete}
                onError={handleError}
                onLoadingChange={setIsAnalyzing}
              />
            )}
          </div>

          <p className="text-[13px] text-sky-ink leading-[1.5] m-0 dark:text-sky-ink-dark">
            Links are opened on our servers, never on your phone. No account needed for text checks.
          </p>
        </section>

        <section className="lg:col-span-7 flex flex-col gap-3" aria-label="Verdict">
          {thoughtStatus !== 'idle' && (
            <ThoughtLine
              status={thoughtStatus}
              title={activeTab === 'url' ? 'Inspecting link' : 'Analyzing message'}
              steps={thoughtSteps}
              tone="sky"
            />
          )}
          {error ? (
            <div className="bg-rose text-rose-ink rounded-3xl p-7 flex flex-col gap-3 dark:bg-rose-dark dark:text-rose-ink-dark">
              <span className="text-[13px] font-semibold uppercase tracking-[0.06em]">
                CHECK ISSUE
              </span>
              <b className="font-display text-[28px] font-bold">Couldn’t finish check</b>
              <p className="text-[15px] m-0">{error}</p>
            </div>
          ) : mapped ? (
            <VerdictCard
              verdict={mapped.verdict}
              target={result?.url || undefined}
              score={mapped.score}
              reasons={mapped.reasons}
              sources={mapped.sources}
              onReport={() => navigate('/app/report')}
            />
          ) : (
            <EmptyState
              icon="?"
              tone="sky"
              title="Paste a message or link"
              text="Your verdict, risk score, and reasons will appear right here."
            />
          )}
        </section>
      </div>

      <Card
        title="History"
        action={
          <Tabs
            variant="pills"
            onSurface
            ariaLabel="Filter history"
            value={historyFilter}
            onChange={(val) => setHistoryFilter(val as 'all' | 'scam' | 'safe')}
            items={[
              { id: 'all', label: 'All' },
              { id: 'scam', label: 'Scams' },
              { id: 'safe', label: 'Safe' },
            ]}
          />
        }
      >
        {filteredHistory.length === 0 ? (
          <p className="text-[14px] text-secondary dark:text-secondary-dark py-2 m-0">
            No saved checks match this filter yet.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-2">
            {filteredHistory.slice(0, 8).map((item, idx) => {
              const v = item.verdict || 'Checked';
              const tone = v.toLowerCase().includes('scam')
                ? 'scam'
                : v.toLowerCase().includes('careful')
                  ? 'careful'
                  : 'safe';
              return (
                <div
                  key={item._id || item.id || idx}
                  className="border border-line rounded-2xl p-4 flex flex-col gap-2.5 dark:border-line-dark"
                >
                  <div className="flex items-center justify-between gap-2">
                    <Chip tone={tone}>{v}</Chip>
                    <span className="text-[12px] text-secondary dark:text-secondary-dark">
                      {item.type || 'Check'}
                    </span>
                  </div>
                  <span className="text-[14px] text-ink dark:text-ground leading-[1.4] line-clamp-2">
                    {item.target || item.details || 'Analysis entry'}
                  </span>
                </div>
              );
            })}
          </div>
        )}
      </Card>
    </div>
  );
}
