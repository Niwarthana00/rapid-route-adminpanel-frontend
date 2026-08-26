import React from 'react';
import { CalendarRangeIcon } from 'lucide-react';

interface PageHeaderProps {
  title: string;
  subtitle: string;
  actions?: React.ReactNode;
  range?: string;
  onRangeChange?: (next: string) => void;
}

const RANGES = ['Today', 'Last 7 days', 'Last 30 days', 'This quarter', 'Year to date'];

export function PageHeader({
  title,
  subtitle,
  actions,
  range,
  onRangeChange
}: PageHeaderProps) {
  return (
    <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
      <div className="min-w-0">
        <h1 className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-slate-50">
          {title}
        </h1>
        <p className="mt-1 max-w-2xl text-sm text-slate-500 dark:text-slate-400">
          {subtitle}
        </p>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        {range && onRangeChange &&
        <div className="relative">
            <CalendarRangeIcon className="pointer-events-none absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <select
            value={range}
            onChange={(e) => onRangeChange(e.target.value)}
            aria-label="Date range"
            className="h-9 rounded border border-slate-200 bg-white pl-8 pr-3 text-sm font-medium text-slate-700 focus:border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200">
            
              {RANGES.map((r) =>
            <option key={r} value={r}>
                  {r}
                </option>
            )}
            </select>
          </div>
        }
        {actions}
      </div>
    </div>);

}