import React from 'react';
import { cn } from '../../utils/cn';

export interface TabItem {
  id: string;
  label: string;
  count?: number;
}

export interface TabsProps {
  items?: TabItem[];
  tabs?: TabItem[];
  value?: string;
  active?: string;
  onChange: (id: string) => void;
  className?: string;
}

export function Tabs({ items, tabs, value, active, onChange, className }: TabsProps) {
  const tabList = tabs || items || [];
  const current = active || value || (tabList[0]?.id ?? '');

  return (
    <div
      role="tablist"
      className={cn(
        'rr-scroll flex gap-1 overflow-x-auto border-b border-slate-200 dark:border-slate-800',
        className
      )}>
      {tabList.map((item) => {
        const isActive = item.id === current;
        return (
          <button
            key={item.id}
            role="tab"
            aria-selected={isActive}
            type="button"
            onClick={() => onChange(item.id)}
            className={cn(
              '-mb-px inline-flex items-center gap-2 whitespace-nowrap border-b-2 px-3 py-2.5 text-sm font-semibold transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600',
              isActive
                ? 'border-blue-600 text-blue-700 dark:border-blue-500 dark:text-blue-400'
                : 'border-transparent text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
            )}>
            {item.label}
            {item.count !== undefined && (
              <span
                className={cn(
                  'rounded px-1.5 py-0.5 text-[11px] font-semibold tabular-nums',
                  isActive
                    ? 'bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-300'
                    : 'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400'
                )}>
                {item.count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}