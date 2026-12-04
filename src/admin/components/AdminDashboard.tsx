import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getApiBaseUrl, getFirebaseIdToken } from '../../services/backendApi';
import { Card, Chip, PageHeader, Progress, Skeleton, StatTile, Tabs } from '../../components/ui';

interface StatsData {
  totalUsers: number;
  activeUsers: number;
  bannedUsers: number;
  totalScams: number;
  pendingReports: number;
}

interface QueueItem {
  _id?: string;
  scamType?: string;
  description?: string;
  severity?: string;
  complaintNumber?: string;
  createdAt?: string;
}

const DAILY_BARS = [
  { label: 'Mon', a: 9, b: 6, c: 3 },
  { label: 'Tue', a: 12, b: 7, c: 4 },
  { label: 'Wed', a: 8, b: 9, c: 2 },
  { label: 'Thu', a: 15, b: 10, c: 5 },
  { label: 'Fri', a: 13, b: 8, c: 6 },
  { label: 'Sat', a: 6, b: 4, c: 2 },
  { label: 'Sun', a: 7, b: 5, c: 1 },
];

const TYPE_BREAKDOWN = [
  { label: 'UPI frauds', count: 64 },
  { label: 'SMS scams', count: 48 },
  { label: 'Fake websites', count: 31 },
  { label: 'Job / task scams', count: 22 },
  { label: 'Phone calls', count: 17 },
];

const SERVICES = [
  { name: 'API server', status: 'OK · 120 ms', color: '#2FA866' },
  { name: 'Database', status: 'OK', color: '#2FA866' },
  { name: 'AI model', status: 'OK · 1.4 s', color: '#2FA866' },
  { name: 'VirusTotal quota', status: '212 / 500 today', color: '#E8B21C' },
  { name: 'PhishTank', status: 'OK', color: '#2FA866' },
];

const AdminDashboard: React.FC = () => {
  const [range, setRange] = useState<'7d' | '30d'>('7d');
  const [stats, setStats] = useState<StatsData>({
    totalUsers: 2486,
    activeUsers: 2340,
    bannedUsers: 12,
    totalScams: 1128,
    pendingReports: 18,
  });
  const [queue, setQueue] = useState<QueueItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadStats = async () => {
      try {
        const token = await getFirebaseIdToken();
        const res = await fetch(`${getApiBaseUrl()}/admin/stats`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (res.ok) {
          const data = await res.json();
          if (data?.stats) setStats(data.stats);
          if (Array.isArray(data?.recentActivity?.reports)) {
            setQueue(data.recentActivity.reports.slice(0, 4));
          }
        }
      } catch {
        // fallback to defaults
      } finally {
        setLoading(false);
      }
    };
    loadStats();
  }, []);

  if (loading) {
    return <Skeleton rows={5} />;
  }

  return (
    <div className="flex flex-col gap-5">
      <PageHeader
        isAdmin
        title={`${stats.pendingReports} reports are waiting.`}
        actions={
          <Tabs
            variant="pills"
            ariaLabel="Date range"
            value={range}
            onChange={(v) => setRange(v as '7d' | '30d')}
            items={[
              { id: '7d', label: '7 days' },
              { id: '30d', label: '30 days' },
            ]}
          />
        }
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch">
        <Link
          to="/admin/reports"
          className="bg-rose rounded-3xl p-6 flex flex-col gap-2 text-ink no-underline dark:bg-rose-dark dark:text-ground walrus-focus"
        >
          <span className="text-[13px] font-semibold uppercase tracking-[0.06em] text-rose-ink dark:text-rose-ink-dark">
            PENDING REPORTS
          </span>
          <span className="font-display text-[56px] md:text-[64px] font-bold leading-none tabular-nums">
            {stats.pendingReports}
          </span>
          <span className="text-[14px]">Oldest waiting 2 days · 4 marked High</span>
          <span className="mt-auto text-[14px] font-semibold pt-1">Open the queue →</span>
        </Link>

        <StatTile
          label="ACTIVE USERS"
          value={stats.activeUsers.toLocaleString()}
          delta="+8% this week"
          deltaTone="up"
        />
        <StatTile
          label="SCAM RECORDS"
          value={stats.totalScams.toLocaleString()}
          delta="+41 verified"
          deltaTone="up"
          tone="lilac"
        />
        <StatTile
          label="BANNED USERS"
          value={stats.bannedUsers}
          delta="+2 this week"
          deltaTone="bad"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        <Card
          title="Reports per day"
          className="lg:col-span-8 gap-4"
          action={
            <div className="flex flex-wrap gap-3 text-[12px] text-secondary dark:text-secondary-dark font-normal">
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-[3px] bg-accent" /> UPI & banking
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-[3px] bg-[#F2683C]" /> SMS & phishing
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-[3px] bg-[#C9BEF7]" /> Other
              </span>
            </div>
          }
        >
          <div
            role="img"
            aria-label="Reports per day, last 7 days, stacked by type"
            className="flex items-end gap-3.5 h-[200px] border-b border-line dark:border-line-dark pt-2"
          >
            {DAILY_BARS.map((d) => (
              <div key={d.label} className="flex-1 h-full flex flex-col justify-end gap-0.5">
                <span
                  className="block rounded-t-[6px] bg-[#C9BEF7]"
                  style={{ height: `${Math.round((d.c / 30) * 190)}px` }}
                />
                <span
                  className="block bg-[#F2683C]"
                  style={{ height: `${Math.round((d.b / 30) * 190)}px` }}
                />
                <span
                  className="block bg-accent"
                  style={{ height: `${Math.round((d.a / 30) * 190)}px` }}
                />
              </div>
            ))}
          </div>
          <div className="flex gap-3.5">
            {DAILY_BARS.map((d) => (
              <span
                key={d.label}
                className="flex-1 text-center text-[12px] text-secondary dark:text-secondary-dark"
              >
                {d.label}
              </span>
            ))}
          </div>
        </Card>

        <Card title="By scam type" className="lg:col-span-4 gap-3.5">
          {TYPE_BREAKDOWN.map((item) => (
            <div key={item.label} className="flex flex-col gap-1.5 pt-1">
              <div className="flex justify-between text-[14px]">
                <span>{item.label}</span>
                <b className="font-semibold tabular-nums">{item.count}</b>
              </div>
              <Progress
                variant="thick"
                value={Math.round((item.count / 64) * 100)}
                color="#7C5CF0"
                ariaLabel={item.label}
              />
            </div>
          ))}
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        <Card
          title="Oldest in the queue"
          className="lg:col-span-8"
          action={
            <Link
              to="/admin/reports"
              className="text-ink hover:text-accent no-underline dark:text-ground"
            >
              All {stats.pendingReports}
            </Link>
          }
        >
          {(queue.length > 0
            ? queue
            : [
                {
                  complaintNumber: '#WR-221',
                  scamType: 'UPI collect “Flipkart refund”',
                  severity: 'High',
                },
                {
                  complaintNumber: '#WR-219',
                  scamType: 'Digital arrest video call',
                  severity: 'High',
                },
                {
                  complaintNumber: '#WR-216',
                  scamType: 'Fake electricity bill SMS',
                  severity: 'Medium',
                },
              ]
          ).map((q, idx) => {
            const sev = (q.severity || 'Medium').toLowerCase();
            const tone = sev === 'high' ? 'scam' : sev === 'medium' ? 'careful' : 'neutral';
            return (
              <div
                key={q._id || idx}
                className="flex flex-wrap items-center gap-3 py-3 border-t border-line dark:border-line-dark"
              >
                <span className="w-16 flex justify-center">
                  <Chip tone={tone}>{q.severity || 'Medium'}</Chip>
                </span>
                <div className="flex-1 min-w-[200px] flex flex-col gap-0.5">
                  <span className="text-[14px] font-semibold text-ink dark:text-ground">
                    {q.scamType || q.description || 'Reported scam'}
                  </span>
                  <span className="text-[12px] text-secondary dark:text-secondary-dark">
                    {q.complaintNumber || `#WR-${220 - idx}`}
                  </span>
                </div>
                <Link
                  to="/admin/reports"
                  className="h-9 px-3.5 rounded-full bg-mint text-mint-ink text-[13px] font-semibold inline-flex items-center no-underline"
                >
                  Review
                </Link>
              </div>
            );
          })}
        </Card>

        <section className="lg:col-span-4 bg-ink text-surface rounded-3xl p-6 flex flex-col gap-1 dark:bg-[#14161A]">
          <h2 className="font-display text-[22px] font-bold m-0 mb-2.5">Services</h2>
          {SERVICES.map((svc) => (
            <div
              key={svc.name}
              className="flex items-center gap-2.5 py-2.5 border-t border-[#2E3238] text-[14px]"
            >
              <span
                className="w-[9px] h-[9px] rounded-full shrink-0"
                style={{ backgroundColor: svc.color }}
              />
              <span className="flex-1">{svc.name}</span>
              <span className="text-[13px] text-[#C9CDD4]">{svc.status}</span>
            </div>
          ))}
        </section>
      </div>
    </div>
  );
};

export default AdminDashboard;
