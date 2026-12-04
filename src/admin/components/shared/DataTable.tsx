import React, { useState } from 'react';
import { Button, Pagination, Skeleton } from '../../../components/ui';

export interface Column<T extends Record<string, unknown>> {
  key: string;
  label: string;
  render?: (value: unknown, row: T) => React.ReactNode;
  sortable?: boolean;
}

export interface DataTableProps<T extends Record<string, unknown>> {
  columns: Column<T>[];
  data: T[];
  selectedId?: string;
  onSelectRow?: (row: T) => void;
  onEdit?: (row: T) => void;
  onDelete?: (row: T) => void;
  loading?: boolean;
  pagination?: {
    currentPage: number;
    totalPages: number;
    onPageChange: (page: number) => void;
  };
  searchable?: boolean;
  onSearch?: (query: string) => void;
}

function DataTable<T extends Record<string, unknown>>({
  columns,
  data,
  selectedId,
  onSelectRow,
  onEdit,
  onDelete,
  loading = false,
  pagination,
  searchable = false,
  onSearch,
}: DataTableProps<T>) {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortConfig, setSortConfig] = useState<{ key: string; direction: 'asc' | 'desc' } | null>(
    null
  );

  const handleSort = (key: string) => {
    setSortConfig((prev) =>
      prev && prev.key === key && prev.direction === 'asc'
        ? { key, direction: 'desc' }
        : { key, direction: 'asc' }
    );
  };

  const sortedData = React.useMemo(() => {
    if (!sortConfig) return data;
    return [...data].sort((a, b) => {
      const av = a[sortConfig.key];
      const bv = b[sortConfig.key];
      if (av == null) return 1;
      if (bv == null) return -1;
      if (av < bv) return sortConfig.direction === 'asc' ? -1 : 1;
      if (av > bv) return sortConfig.direction === 'asc' ? 1 : -1;
      return 0;
    });
  }, [data, sortConfig]);

  if (loading) {
    return <Skeleton rows={5} />;
  }

  return (
    <div className="flex flex-col gap-3">
      {searchable && onSearch && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            onSearch(searchQuery);
          }}
          className="flex gap-2"
        >
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              onSearch(e.target.value);
            }}
            placeholder="Search…"
            className="h-11 w-full max-w-[280px] px-4 rounded-full bg-surface text-[14px] text-ink border border-border focus:outline-none dark:bg-surface-dark dark:border-line-dark dark:text-ground"
          />
        </form>
      )}

      <div className="bg-surface rounded-3xl px-4 py-3 dark:bg-surface-dark">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[680px] border-collapse">
            <thead>
              <tr>
                {columns.map((col) => (
                  <th
                    key={col.key}
                    onClick={() => col.sortable && handleSort(col.key)}
                    className={`text-left text-[12px] font-medium text-secondary py-3 px-2.5 border-b border-line dark:text-secondary-dark dark:border-line-dark ${
                      col.sortable ? 'cursor-pointer hover:text-ink dark:hover:text-ground' : ''
                    }`}
                  >
                    {col.label}
                  </th>
                ))}
                {(onEdit || onDelete) && (
                  <th className="text-left text-[12px] font-medium text-secondary py-3 px-2.5 border-b border-line dark:border-line-dark">
                    <span className="sr-only">Actions</span>
                  </th>
                )}
              </tr>
            </thead>
            <tbody>
              {sortedData.map((row, idx) => {
                const rowId = String(row._id || row.id || idx);
                const isSelected = Boolean(selectedId && selectedId === rowId);
                return (
                  <tr
                    key={rowId}
                    onClick={() => onSelectRow?.(row)}
                    className={`${
                      isSelected
                        ? 'bg-[#F6F4FF] dark:bg-lilac-dark/40'
                        : 'hover:bg-ground/40 dark:hover:bg-line-dark/30'
                    } ${onSelectRow ? 'cursor-pointer' : ''}`}
                  >
                    {columns.map((col) => {
                      const val = row[col.key];
                      return (
                        <td
                          key={col.key}
                          className="py-3 px-2.5 border-b border-line text-[14px] text-ink dark:border-line-dark dark:text-ground"
                        >
                          {col.render ? col.render(val, row) : String(val ?? '—')}
                        </td>
                      );
                    })}
                    {(onEdit || onDelete) && (
                      <td className="py-3 px-2.5 border-b border-line dark:border-line-dark">
                        <div className="flex items-center gap-1.5">
                          {onEdit && (
                            <Button
                              variant="secondary"
                              size="xs"
                              onClick={(e) => {
                                e.stopPropagation();
                                onEdit(row);
                              }}
                            >
                              Edit
                            </Button>
                          )}
                          {onDelete && (
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                onDelete(row);
                              }}
                              className="h-9 px-3 rounded-full bg-ground text-[13px] font-medium text-ink hover:bg-rose hover:text-rose-ink transition-colors dark:bg-line-dark dark:text-ground walrus-focus"
                            >
                              Delete
                            </button>
                          )}
                        </div>
                      </td>
                    )}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {pagination && pagination.totalPages > 1 && (
        <div className="pt-2">
          <Pagination
            currentPage={pagination.currentPage}
            totalPages={pagination.totalPages}
            onPageChange={pagination.onPageChange}
          />
        </div>
      )}
    </div>
  );
}

export default DataTable;
