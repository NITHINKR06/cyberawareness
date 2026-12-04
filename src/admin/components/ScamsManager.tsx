import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getApiBaseUrl, getFirebaseIdToken } from '../../services/backendApi';
import { toastService } from '../../utils/toast';
import DataTable, { Column } from './shared/DataTable';
import { Button, Chip, FilterChip, PageHeader } from '../../components/ui';

interface ScamRow extends Record<string, unknown> {
  _id: string;
  title: string;
  category: string;
  severity: string;
  websiteUrl?: string;
  phoneNumber?: string;
  isVerified: boolean;
  reportCount: number;
  createdAt: string;
}

const CATEGORIES = [
  'All',
  'Phishing',
  'Fraud',
  'Investment',
  'Identity theft',
  'Romance',
  'Other',
];

const ScamsManager: React.FC = () => {
  const [scams, setScams] = useState<ScamRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [categoryFilter, setCategoryFilter] = useState('All');

  const fetchScams = async () => {
    setLoading(true);
    try {
      const token = await getFirebaseIdToken();
      const params = new URLSearchParams({
        page: currentPage.toString(),
        limit: '10',
        ...(categoryFilter !== 'All' && { category: categoryFilter.toLowerCase() }),
      });
      const res = await fetch(`${getApiBaseUrl()}/admin/scams?${params}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        const data = await res.json();
        setScams(Array.isArray(data.scams) ? data.scams : []);
        setTotalPages(data.totalPages || 1);
      }
    } catch {
      setScams([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchScams();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentPage, categoryFilter]);

  const handleDelete = async (row: ScamRow) => {
    try {
      const token = await getFirebaseIdToken();
      const res = await fetch(`${getApiBaseUrl()}/admin/scams/${row._id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        toastService.success('Entry removed.');
        fetchScams();
      }
    } catch {
      toastService.error('Could not delete entry.');
    }
  };

  const columns: Column<ScamRow>[] = [
    {
      key: 'title',
      label: 'Entry',
      render: (_, row) => (
        <div className="flex flex-col gap-0.5">
          <b className="font-semibold text-ink dark:text-ground">{row.title}</b>
          <span className="font-mono text-[12px] text-secondary dark:text-secondary-dark">
            {row.websiteUrl || row.phoneNumber || '—'}
          </span>
        </div>
      ),
    },
    {
      key: 'category',
      label: 'Category',
      render: (v) => <span className="capitalize">{String(v || 'Other')}</span>,
    },
    {
      key: 'severity',
      label: 'Severity',
      render: (v) => {
        const s = String(v || 'medium').toLowerCase();
        return (
          <Chip tone={s === 'high' ? 'scam' : s === 'medium' ? 'careful' : 'neutral'}>
            {String(v || 'Medium')}
          </Chip>
        );
      },
    },
    {
      key: 'reportCount',
      label: 'Reports',
      render: (v) => <span className="tabular-nums">{Number(v || 1)}</span>,
    },
    {
      key: 'isVerified',
      label: 'Verified',
      render: (v) => <Chip tone={v ? 'safe' : 'neutral'}>{v ? 'Verified' : 'Pending'}</Chip>,
    },
    {
      key: 'createdAt',
      label: 'Added',
      render: (v) =>
        v
          ? new Date(String(v)).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })
          : '—',
    },
  ];

  return (
    <div className="flex flex-col gap-5">
      <PageHeader
        isAdmin
        title="Scam database"
        count={scams.length}
        subline="Every entry here powers the checker and the browser extension."
        actions={
          <Button onClick={() => toastService.info('Use Reports queue to verify new entries.')}>
            Add entry
          </Button>
        }
      />

      <section className="bg-lilac rounded-3xl px-6 py-5 flex flex-wrap items-center gap-4 dark:bg-lilac-dark">
        <span className="font-display text-[36px] font-bold text-ink dark:text-ground">5</span>
        <span className="flex-1 min-w-[260px] text-[15px] text-ink dark:text-ground">
          verified reports this week aren’t in the database yet. Adding them makes the extension
          block those sites for everyone.
        </span>
        <Link
          to="/admin/reports"
          className="h-11 px-[18px] rounded-full bg-surface text-ink text-[14px] font-semibold inline-flex items-center no-underline dark:bg-surface-dark dark:text-ground"
        >
          Review the 5
        </Link>
      </section>

      <div className="flex flex-wrap gap-2">
        {CATEGORIES.map((cat) => (
          <FilterChip
            key={cat}
            selected={categoryFilter === cat}
            onClick={() => {
              setCategoryFilter(cat);
              setCurrentPage(1);
            }}
          >
            {cat}
          </FilterChip>
        ))}
      </div>

      <DataTable
        columns={columns}
        data={scams}
        loading={loading}
        onDelete={handleDelete}
        pagination={{
          currentPage,
          totalPages,
          onPageChange: setCurrentPage,
        }}
      />
    </div>
  );
};

export default ScamsManager;
