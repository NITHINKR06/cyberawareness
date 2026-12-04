import React, { useState, useEffect } from 'react';
import { getApiBaseUrl, getFirebaseIdToken } from '../../services/backendApi';
import { toastService } from '../../utils/toast';
import { Button, Chip, EmptyState, PageHeader, Skeleton, Tabs } from '../../components/ui';

interface Report {
  _id: string;
  userId?: { username?: string; email?: string };
  scamType: string;
  description: string;
  websiteUrl?: string;
  phoneNumber?: string;
  severity: string;
  status: string;
  complaintNumber?: string;
  createdAt: string;
}

const ReportsManager: React.FC = () => {
  const [reports, setReports] = useState<Report[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('pending');
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [teamNote, setTeamNote] = useState('');

  const fetchReports = async () => {
    setLoading(true);
    try {
      const token = await getFirebaseIdToken();
      const params = new URLSearchParams({
        page: '1',
        limit: '25',
        search: searchQuery,
        status: statusFilter === 'all' ? '' : statusFilter,
      });
      const res = await fetch(`${getApiBaseUrl()}/admin/reports?${params}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        const data = await res.json();
        setReports(Array.isArray(data.reports) ? data.reports : []);
        setSelectedIdx(0);
      }
    } catch {
      setReports([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReports();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [statusFilter, searchQuery]);

  const current = reports[selectedIdx];

  const updateStatus = async (status: string) => {
    if (!current) return;
    try {
      const token = await getFirebaseIdToken();
      const res = await fetch(`${getApiBaseUrl()}/admin/reports/${current._id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status, notes: teamNote }),
      });
      if (res.ok) {
        toastService.success(`Report marked as ${status}.`);
        fetchReports();
      } else {
        toastService.error('Could not update report.');
      }
    } catch {
      toastService.error('Could not update report.');
    }
  };

  return (
    <div className="flex flex-col gap-5">
      <PageHeader
        isAdmin
        title="Reports"
        actions={
          <Tabs
            variant="counted"
            ariaLabel="Status"
            value={statusFilter}
            onChange={setStatusFilter}
            items={[
              { id: 'pending', label: 'Pending' },
              { id: 'investigating', label: 'Investigating' },
              { id: 'verified', label: 'Verified' },
              { id: 'resolved', label: 'Resolved' },
              { id: 'dismissed', label: 'Dismissed' },
            ]}
          />
        }
      />

      {loading ? (
        <Skeleton rows={5} />
      ) : reports.length === 0 ? (
        <EmptyState
          icon="✓"
          tone="mint"
          title="Queue is clear"
          text="No reports in this status. New ones will appear here."
        />
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          <section aria-label="Queue" className="lg:col-span-5 flex flex-col gap-2">
            <input
              type="search"
              aria-label="Search reports"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by complaint #, name or link…"
              className="h-11 px-4 rounded-full bg-surface text-[14px] text-ink border-0 focus:outline-none dark:bg-surface-dark dark:text-ground"
            />

            {reports.map((r, idx) => {
              const sev = (r.severity || 'medium').toLowerCase();
              const tone = sev === 'high' ? 'scam' : sev === 'medium' ? 'careful' : 'neutral';
              const active = idx === selectedIdx;
              return (
                <button
                  key={r._id}
                  type="button"
                  onClick={() => setSelectedIdx(idx)}
                  className={`flex flex-col items-start gap-1.5 px-[18px] py-4 rounded-card-sm bg-surface text-left border-2 transition-colors dark:bg-surface-dark walrus-focus ${
                    active ? 'border-ink dark:border-ground' : 'border-transparent'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 w-full">
                    <span className="text-[12px] text-secondary dark:text-secondary-dark">
                      {r.complaintNumber || `#${r._id.slice(-5).toUpperCase()}`} ·{' '}
                      {new Date(r.createdAt).toLocaleDateString('en-IN')}
                    </span>
                    <Chip tone={tone}>{r.severity || 'Medium'}</Chip>
                  </div>
                  <span className="text-[15px] font-semibold text-ink dark:text-ground line-clamp-1">
                    {r.scamType}
                  </span>
                  <span className="text-[13px] text-secondary dark:text-secondary-dark line-clamp-1">
                    {r.description}
                  </span>
                </button>
              );
            })}
          </section>

          {current && (
            <article className="lg:col-span-7 bg-surface rounded-4xl overflow-hidden dark:bg-surface-dark">
              <div className="bg-rose p-7 flex flex-col gap-2 dark:bg-rose-dark">
                <span className="text-[13px] font-semibold uppercase tracking-[0.06em] text-rose-ink dark:text-rose-ink-dark">
                  {current.complaintNumber || `#${current._id.slice(-5).toUpperCase()}`} ·{' '}
                  {current.scamType} · {current.severity} severity
                </span>
                <h2 className="font-display text-[28px] md:text-[32px] font-bold leading-[1.1] text-ink dark:text-ground m-0">
                  {current.scamType}
                </h2>
                <span className="text-[14px] text-ink dark:text-ground">
                  Reported by {current.userId?.username || 'Anonymous'} ·{' '}
                  {new Date(current.createdAt).toLocaleDateString('en-IN')}
                </span>
              </div>

              <div className="p-7 flex flex-col gap-5">
                <p className="text-[15px] leading-[1.6] text-ink dark:text-ground m-0">
                  {current.description}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  <div className="bg-ground rounded-2xl p-3.5 dark:bg-ground-dark">
                    <span className="text-[12px] text-secondary dark:text-secondary-dark block">
                      Link / UPI
                    </span>
                    <span className="text-[14px] font-semibold break-all">
                      {current.websiteUrl || '—'}
                    </span>
                  </div>
                  <div className="bg-ground rounded-2xl p-3.5 dark:bg-ground-dark">
                    <span className="text-[12px] text-secondary dark:text-secondary-dark block">
                      Phone
                    </span>
                    <span className="text-[14px] font-semibold">
                      {current.phoneNumber || '—'}
                    </span>
                  </div>
                  <div className="bg-ground rounded-2xl p-3.5 dark:bg-ground-dark">
                    <span className="text-[12px] text-secondary dark:text-secondary-dark block">
                      Status
                    </span>
                    <span className="text-[14px] font-semibold capitalize">{current.status}</span>
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="admin-note"
                    className="text-[14px] font-semibold text-ink dark:text-ground"
                  >
                    Note for the team
                  </label>
                  <textarea
                    id="admin-note"
                    rows={2}
                    value={teamNote}
                    onChange={(e) => setTeamNote(e.target.value)}
                    placeholder="Visible to moderators only"
                    className="w-full px-4 py-3 border border-border rounded-input text-[14px] resize-none bg-surface text-ink dark:bg-surface-dark dark:border-line-dark dark:text-ground"
                  />
                </div>

                <div className="flex flex-wrap items-center gap-2 border-t border-line pt-5 dark:border-line-dark">
                  <Button onClick={() => updateStatus('verified')}>
                    Verify + add to scam DB
                  </Button>
                  <Button
                    variant="tint"
                    tint="butter"
                    onClick={() => updateStatus('investigating')}
                  >
                    Mark investigating
                  </Button>
                  <button
                    type="button"
                    onClick={() => updateStatus('dismissed')}
                    className="ml-auto h-12 px-4 rounded-full text-[14px] text-secondary hover:text-ink dark:text-secondary-dark"
                  >
                    Dismiss
                  </button>
                </div>
              </div>
            </article>
          )}
        </div>
      )}
    </div>
  );
};

export default ReportsManager;
