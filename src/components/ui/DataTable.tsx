import React, { useMemo, useState } from 'react';
import {
  ChevronDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ChevronUpIcon,
  Columns3Icon,
  SearchIcon } from
'lucide-react';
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

interface DataTableProps<T> {
  rows: T[];
  columns: Column<T>[];
  rowKey: (row: T) => string;
  searchValue?: (row: T) => string;
  searchPlaceholder?: string;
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
  toolbarLeft,
  toolbarRight,
  pageSize = 8,
  emptyMessage = 'No records match the current filters.',
  onRowClick,
  dense = false
}: DataTableProps<T>) {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [sort, setSort] = useState<{key: string;dir: 'asc' | 'desc';} | null>(null);
  const [hidden, setHidden] = useState<string[]>([]);
  const [showColumns, setShowColumns] = useState(false);

  const visibleColumns = columns.filter((c) => !hidden.includes(c.key));

  const filtered = useMemo(() => {
    if (!query.trim() || !searchValue) return rows;
    const q = query.trim().toLowerCase();
    return rows.filter((row) => searchValue(row).toLowerCase().includes(q));
  }, [rows, query, searchValue]);

  const sorted = useMemo(() => {
    if (!sort) return filtered;
    const col = columns.find((c) => c.key === sort.key);
    if (!col?.sortValue) return filtered;
    const dir = sort.dir === 'asc' ? 1 : -1;
    return [...filtered].sort((a, b) => {
      const av = col.sortValue!(a);
      const bv = col.sortValue!(b);
      if (typeof av === 'number' && typeof bv === 'number') return (av - bv) * dir;
      return String(av).localeCompare(String(bv)) * dir;
    });
  }, [filtered, sort, columns]);

  const pageCount = Math.max(1, Math.ceil(sorted.length / pageSize));
  const current = Math.min(page, pageCount - 1);
  const pageRows = sorted.slice(current * pageSize, current * pageSize + pageSize);

  const toggleSort = (col: Column<T>) => {
    if (!col.sortValue) return;
    setSort((prev) =>
    prev?.key === col.key ?
    { key: col.key, dir: prev.dir === 'asc' ? 'desc' : 'asc' } :
    { key: col.key, dir: 'asc' }
    );
  };

  return (
    <div>
      {(searchValue || toolbarLeft || toolbarRight) &&
      <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 px-4 py-3 dark:border-slate-800 sm:px-5">
          {searchValue &&
        <div className="relative min-w-[200px] flex-1 sm:max-w-xs">
              <SearchIcon className="pointer-events-none absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPage(0);
            }}
            placeholder={searchPlaceholder}
            aria-label={searchPlaceholder}
            className="h-9 w-full rounded border border-slate-200 bg-white pl-8 pr-3 text-sm text-slate-800 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100" />
          
            </div>
        }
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
              {showColumns &&
            <>
                  <div
                className="fixed inset-0 z-10"
                onClick={() => setShowColumns(false)} />
              
                  <div className="absolute right-0 z-20 mt-1 w-56 rounded border border-slate-200 bg-white p-1.5 shadow-pop dark:border-slate-700 dark:bg-slate-900">
                    {columns.map((col) =>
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
                    onChange={(e) =>
                    setHidden((prev) =>
                    e.target.checked ?
                    prev.filter((k) => k !== col.key) :
                    [...prev, col.key]
                    )
                    } />
                  
                        {col.header}
                      </label>
                )}
                  </div>
                </>
            }
            </div>
          </div>
        </div>
      }

      <div className="rr-scroll overflow-x-auto">
        <table className="w-full min-w-[720px] border-collapse text-left">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900/60">
              {visibleColumns.map((col) => {
                const active = sort?.key === col.key;
                return (
                  <th
                    key={col.key}
                    scope="col"
                    className={cn(
                      'whitespace-nowrap px-4 py-2.5 text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400',
                      col.align === 'right' && 'text-right',
                      col.align === 'center' && 'text-center',
                      col.className
                    )}>
                    
                    {col.sortValue ?
                    <button
                      type="button"
                      onClick={() => toggleSort(col)}
                      className={cn(
                        'inline-flex items-center gap-1 uppercase tracking-wide transition-colors duration-150 ease-out hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:hover:text-slate-100',
                        active && 'text-blue-600 dark:text-blue-400'
                      )}>
                      
                        {col.header}
                        {active && sort?.dir === 'asc' ?
                      <ChevronUpIcon className="h-3 w-3" /> :
                      active ?
                      <ChevronDownIcon className="h-3 w-3" /> :

                      <ChevronDownIcon className="h-3 w-3 opacity-30" />
                      }
                      </button> :

                    col.header
                    }
                  </th>);

              })}
            </tr>
          </thead>
          <tbody>
            {pageRows.length === 0 &&
            <tr>
                <td
                colSpan={visibleColumns.length}
                className="px-4 py-12 text-center text-sm text-slate-500 dark:text-slate-400">
                
                  {emptyMessage}
                </td>
              </tr>
            }
            {pageRows.map((row) =>
            <tr
              key={rowKey(row)}
              onClick={onRowClick ? () => onRowClick(row) : undefined}
              className={cn(
                'border-b border-slate-100 last:border-0 dark:border-slate-800/70',
                onRowClick &&
                'cursor-pointer transition-colors duration-150 ease-out hover:bg-slate-50 dark:hover:bg-slate-800/50'
              )}>
              
                {visibleColumns.map((col) =>
              <td
                key={col.key}
                className={cn(
                  'px-4 align-middle text-sm text-slate-700 dark:text-slate-300',
                  dense ? 'py-2' : 'py-3',
                  col.align === 'right' && 'text-right',
                  col.align === 'center' && 'text-center',
                  col.className
                )}>
                
                    {col.render(row)}
                  </td>
              )}
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {sorted.length > pageSize &&
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 px-4 py-3 dark:border-slate-800 sm:px-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Showing{' '}
            <span className="font-semibold tabular-nums text-slate-700 dark:text-slate-200">
              {current * pageSize + 1}–{Math.min(sorted.length, (current + 1) * pageSize)}
            </span>{' '}
            of <span className="tabular-nums">{sorted.length}</span>
          </p>
          <div className="flex items-center gap-1">
            <button
            type="button"
            onClick={() => setPage(Math.max(0, current - 1))}
            disabled={current === 0}
            aria-label="Previous page"
            className="inline-flex h-8 w-8 items-center justify-center rounded border border-slate-200 text-slate-500 transition-colors duration-150 ease-out hover:bg-slate-50 disabled:opacity-40 dark:border-slate-700 dark:hover:bg-slate-800">
            
              <ChevronLeftIcon className="h-4 w-4" />
            </button>
            <span className="px-2 text-xs font-semibold tabular-nums text-slate-600 dark:text-slate-300">
              {current + 1} / {pageCount}
            </span>
            <button
            type="button"
            onClick={() => setPage(Math.min(pageCount - 1, current + 1))}
            disabled={current >= pageCount - 1}
            aria-label="Next page"
            className="inline-flex h-8 w-8 items-center justify-center rounded border border-slate-200 text-slate-500 transition-colors duration-150 ease-out hover:bg-slate-50 disabled:opacity-40 dark:border-slate-700 dark:hover:bg-slate-800">
            
              <ChevronRightIcon className="h-4 w-4" />
            </button>
          </div>
        </div>
      }
    </div>);

}