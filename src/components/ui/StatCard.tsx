import React from 'react';
import { ArrowDownRightIcon, ArrowUpRightIcon } from 'lucide-react';
import { cn } from '../../utils/cn';

type Accent = 'default' | 'amber' | 'red' | 'blue';

const ACCENTS: Record<Accent, string> = {
  default: 'border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900',
  blue: 'border-blue-200 bg-blue-50 dark:border-blue-500/30 dark:bg-blue-500/10',
  amber: 'border-[#FDE68A] bg-[#FEF3C7] dark:border-amber-500/30 dark:bg-amber-500/10',
  red: 'border-[#FCA5A5] bg-[#FEE2E2] dark:border-red-500/30 dark:bg-red-500/10'
};

interface StatCardProps {
  label: string;
  value: string;
  hint?: string;
  icon?: React.ReactNode;
  accent?: Accent;
  delta?: {value: string;positive: boolean;caption: string;};
  live?: boolean;
}

export function StatCard({
  label,
  value,
  hint,
  icon,
  accent = 'default',
  delta,
  live
}: StatCardProps) {
  return (
    <div
      className={cn(
        'rounded-lg border p-4 shadow-card',
        ACCENTS[accent]
      )}>
      
      <div className="flex items-start justify-between gap-3">
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
          {label}
        </p>
        <div className="flex items-center gap-2">
          {live &&
          <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-70 animate-ping2" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
          }
          {icon && <span className="text-slate-400 dark:text-slate-500">{icon}</span>}
        </div>
      </div>
      <p className="mt-3 text-3xl font-semibold tabular-nums tracking-tight text-slate-900 dark:text-slate-50">
        {value}
      </p>
      <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1">
        {delta &&
        <span
          className={cn(
            'inline-flex items-center gap-0.5 text-xs font-semibold tabular-nums',
            delta.positive ?
            'text-emerald-700 dark:text-emerald-400' :
            'text-red-700 dark:text-red-400'
          )}>
          
            {delta.positive ?
          <ArrowUpRightIcon className="h-3.5 w-3.5" /> :

          <ArrowDownRightIcon className="h-3.5 w-3.5" />
          }
            {delta.value}
          </span>
        }
        {(delta?.caption || hint) &&
        <span className="text-xs text-slate-500 dark:text-slate-400">
            {delta?.caption ?? hint}
          </span>
        }
      </div>
    </div>);

}