import React from 'react';
import { cn } from '../../utils/cn';

interface PanelProps {
  title?: string;
  description?: string;
  actions?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
  bodyClassName?: string;
  as?: 'section' | 'div' | 'article';
}

export function Panel({
  title,
  description,
  actions,
  children,
  className,
  bodyClassName,
  as: Tag = 'section'
}: PanelProps) {
  return (
    <Tag
      className={cn(
        'rounded-lg border border-slate-200 bg-white shadow-card dark:border-slate-800 dark:bg-slate-900',
        className
      )}>
      
      {(title || actions) &&
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-200 px-4 py-3 dark:border-slate-800 sm:px-5">
          <div className="min-w-0">
            {title &&
          <h2 className="truncate text-sm font-semibold text-slate-900 dark:text-slate-100">
                {title}
              </h2>
          }
            {description &&
          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                {description}
              </p>
          }
          </div>
          {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
        </div>
      }
      <div className={cn('p-4', bodyClassName)}>{children}</div>
    </Tag>);

}