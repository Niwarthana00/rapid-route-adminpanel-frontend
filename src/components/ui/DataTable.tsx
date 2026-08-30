import React, { useMemo, useState } from 'react';
import {
  ChevronDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ChevronUpIcon,
  Columns3Icon,
  SearchIcon,
} from 'lucide-react';
import { cn } from '../../utils/cn';

export interface Column<T> {
  key: string;
  header: string;
  render: (row: T) => React.ReactNode;
  sortValue?: (row: T) => string | number;
  align?: 'left' | 'right' | 'center';
  className?: string;
  alwaysVisible?: boolean;
}

export interface DataTableProps<T> {
  rows: T[];
  columns: Column<T>[];
  rowKey: (row: T) => string;
  searchValue?: (row: T) => string;
  searchPlaceholder?: string;
  search?: string;
  onSearchChange?: (value: string) => void;
  toolbarLeft?: React.ReactNode;
  toolbarRight?: React.ReactNode;
  pageSize?: number;
  emptyMessage?: string;
  onRowClick?: (row: T) => void;
  dense?: boolean;
}

export function DataTable<T>({
  rows,
  columns,
  rowKey,
  searchValue,
  searchPlaceholder = 'Search…',
  search,
  onSearchChange,
  toolbarLeft,
  toolbarRight,
  pageSize = 8,
  emptyMessage = 'No records match the current filters.',
  onRowClick,
  dense = false,
}: DataTableProps<T>) {
  const [internalQuery, setInternalQuery] = useState('');
  const [page, setPage] = useState(0);
  const [sort, setSort] = useState<{ key: string; dir: 'asc' | 'desc' } | null>(null);
  const [hidden, setHidden] = useState<string[]>([]);
  const [showColumns, setShowColumns] = useState(false);

  const query = search !== undefined ? search : internalQuery;
  const isServerSearch = Boolean(onSearchChange);

  const visibleColumns = columns.filter((c) => !hidden.includes(c.key));

  const filtered = useMemo(() => {
    if (isServerSearch || !query.trim() || !searchValue) return rows;
    const q = query.trim().toLowerCase();
    return rows.filter((row) => searchValue(row).toLowerCase().includes(q));
  }, [rows, query, searchValue, isServerSearch]);

  const sorted = useMemo(() => {
    if (!sort) return filtered;
    const col = columns.find((c) => c.key === sort.key);
    if (!col?.sortValue) return filtered;
    const dir = sort.dir === 'asc' ? 1 : -1;
    return [...filtered].sort((a, b) => {
      const av = col.sortValue!(a);
      const bv = col.sortValue!(b);
      if (typeof av === 'number' && typeof bv === 'number') {
        return (av - bv) * dir;
      }
      return String(av).localeCompare(String(bv)) * dir;
    });
  }, [filtered, sort, columns]);

  const totalPages = Math.max(1, Math.ceil(sorted.length / pageSize));
  const currentPage = Math.min(page, totalPages - 1);
  const paginated = sorted.slice(currentPage * pageSize, (currentPage + 1) * pageSize);

  const toggleSort = (col: Column<T>) => {
    if (!col.sortValue) return;
    setSort((prev) =>
      prev?.key === col.key
        ? { key: col.key, dir: prev.dir === 'asc' ? 'desc' : 'asc' }
        : { key: col.key, dir: 'asc' }
    );
  };

  return (
    <div>
      {(searchValue || onSearchChange || toolbarLeft || toolbarRight) && (
        <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 px-4 py-3 dark:border-slate-800 sm:px-5">
          {(searchValue || onSearchChange) && (
            <div className="relative min-w-[200px] flex-1 sm:max-w-xs">
              <SearchIcon className="pointer-events-none absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                value={query}
                onChange={(e) => {
                  const val = e.target.value;
                  if (onSearchChange) {
                    onSearchChange(val);
                  } else {
                    setInternalQuery(val);
                  }
                  setPage(0);
                }}
                placeholder={searchPlaceholder}
                aria-label={searchPlaceholder}
                className="h-9 w-full rounded border border-slate-200 bg-white pl-8 pr-3 text-sm text-slate-800 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
              />
            </div>
          )}
          {toolbarLeft}
          <div className="ml-auto flex flex-wrap items-center gap-2">
            {toolbarRight}
            <div className="relative">
              <button
                type="button"
                onClick={() => setShowColumns((v) => !v)}
                aria-expanded={showColumns}
                className="inline-flex h-9 items-center gap-1.5 rounded border border-slate-200 bg-white px-2.5 text-xs font-semibold text-slate-600 transition-colors duration-150 ease-out hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800">
                <Columns3Icon className="h-3.5 w-3.5" />
                Columns
              </button>
              {showColumns && (
                <>
                  <div
                    className="fixed inset-0 z-10"
                    onClick={() => setShowColumns(false)}
                  />
                  <div className="absolute right-0 z-20 mt-1 w-56 rounded border border-slate-200 bg-white p-1.5 shadow-pop dark:border-slate-700 dark:bg-slate-900">
                    {columns.map((col) => (
                      <label
                        key={col.key}
                        className={cn(
                          'flex cursor-pointer items-center gap-2 rounded px-2 py-1.5 text-xs text-slate-600 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-800',
                          col.alwaysVisible && 'cursor-not-allowed opacity-50'
                        )}>
                        <input
                          type="checkbox"
                          className="h-3.5 w-3.5 rounded border-slate-300 text-blue-600 focus:ring-blue-600"
                          disabled={col.alwaysVisible}
                          checked={!hidden.includes(col.key)}
                          onChange={() => {
                            if (col.alwaysVisible) return;
                            setHidden((prev) =>
                              prev.includes(col.key)
                                ? prev.filter((k) => k !== col.key)
                                : [...prev, col.key]
                            );
                          }}
                        />
                        {col.header || col.key}
                      </label>
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      <div className="rr-scroll overflow-x-auto">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900/60">
              {visibleColumns.map((col) => {
                const isSorted = sort?.key === col.key;
                const canSort = Boolean(col.sortValue);
                return (
                  <th
                    key={col.key}
                    scope="col"
                    className={cn(
                      'whitespace-nowrap px-4 text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400 sm:px-5',
                      dense ? 'py-2' : 'py-2.5',
                      col.align === 'right' && 'text-right',
                      col.align === 'center' && 'text-center',
                      col.className
                    )}>
                    {canSort ? (
                      <button
                        type="button"
                        onClick={() => toggleSort(col)}
                        className="inline-flex items-center gap-1 hover:text-slate-900 focus-visible:outline-none dark:hover:text-slate-200">
                        <span>{col.header}</span>
                        <span className="flex flex-col">
                          {isSorted && sort.dir === 'asc' ? (
                            <ChevronUpIcon className="h-3 w-3 text-blue-600" />
                          ) : isSorted && sort.dir === 'desc' ? (
                            <ChevronDownIcon className="h-3 w-3 text-blue-600" />
                          ) : (
                            <ChevronDownIcon className="h-3 w-3 opacity-30" />
                          )}
                        </span>
                      </button>
                    ) : (
                      col.header
                    )}
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
            {paginated.length === 0 ? (
              <tr>
                <td
                  colSpan={visibleColumns.length}
                  className="px-4 py-8 text-center text-xs text-slate-500 dark:text-slate-400 sm:px-5">
                  {emptyMessage}
                </td>
              </tr>
            ) : (
              paginated.map((row) => (
                <tr
                  key={rowKey(row)}
                  onClick={() => onRowClick?.(row)}
                  className={cn(
                    'transition-colors duration-150 ease-out hover:bg-slate-50/70 dark:hover:bg-slate-800/50',
                    onRowClick && 'cursor-pointer'
                  )}>
                  {visibleColumns.map((col) => (
                    <td
                      key={col.key}
                      className={cn(
                        'px-4 text-xs text-slate-700 dark:text-slate-300 sm:px-5',
                        dense ? 'py-2' : 'py-3',
                        col.align === 'right' && 'text-right',
                        col.align === 'center' && 'text-center',
                        col.className
                      )}>
                      {col.render(row)}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 px-4 py-3 text-xs text-slate-500 dark:border-slate-800 sm:px-5">
        <p className="tabular-nums">
          Showing <span className="font-semibold text-slate-900 dark:text-slate-100">{sorted.length === 0 ? 0 : currentPage * pageSize + 1}</span>–
          <span className="font-semibold text-slate-900 dark:text-slate-100">{Math.min((currentPage + 1) * pageSize, sorted.length)}</span> of{' '}
          <span className="font-semibold text-slate-900 dark:text-slate-100">{sorted.length}</span> records
        </p>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            disabled={currentPage === 0}
            onClick={() => setPage((p) => Math.max(0, p - 1))}
            className="inline-flex h-8 items-center gap-1 rounded border border-slate-200 bg-white px-2.5 font-medium text-slate-700 transition-colors duration-150 ease-out hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800">
            <ChevronLeftIcon className="h-3.5 w-3.5" />
            Previous
          </button>
          <span className="px-2 tabular-nums">
            Page {currentPage + 1} of {totalPages}
          </span>
          <button
            type="button"
            disabled={currentPage >= totalPages - 1}
            onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
            className="inline-flex h-8 items-center gap-1 rounded border border-slate-200 bg-white px-2.5 font-medium text-slate-700 transition-colors duration-150 ease-out hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800">
            Next
            <ChevronRightIcon className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}