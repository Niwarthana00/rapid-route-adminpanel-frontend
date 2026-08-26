import React from 'react';
import { cn } from '../../utils/cn';
import { Tone, toneFor } from '../../utils/status';

const TONE_CLASSES: Record<Tone, string> = {
  success:
  'text-[#15803D] bg-[#DCFCE7] border-[#86EFAC] dark:bg-emerald-500/10 dark:text-emerald-300 dark:border-emerald-500/30',
  info: 'text-[#1D4ED8] bg-[#DBEAFE] border-[#93C5FD] dark:bg-blue-500/10 dark:text-blue-300 dark:border-blue-500/30',
  warning:
  'text-[#B45309] bg-[#FEF3C7] border-[#FDE68A] dark:bg-amber-500/10 dark:text-amber-300 dark:border-amber-500/30',
  danger:
  'text-[#B91C1C] bg-[#FEE2E2] border-[#FCA5A5] dark:bg-red-500/10 dark:text-red-300 dark:border-red-500/30',
  neutral:
  'text-slate-600 bg-slate-100 border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700'
};

interface StatusBadgeProps {
  label: string;
  tone?: Tone;
  icon?: React.ReactNode;
  className?: string;
}

export function StatusBadge({ label, tone, icon, className }: StatusBadgeProps) {
  const resolved = tone ?? toneFor(label);
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 whitespace-nowrap rounded border px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide',
        TONE_CLASSES[resolved],
        className
      )}>
      
      {icon}
      {label.replace(/_/g, ' ')}
    </span>);

}