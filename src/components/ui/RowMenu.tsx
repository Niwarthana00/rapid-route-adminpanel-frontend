import React, { useState } from 'react';
import { MoreHorizontalIcon } from 'lucide-react';
import { cn } from '../../utils/cn';

export interface RowMenuAction {
  label: string;
  icon?: React.ReactNode;
  onClick?: () => void;
  onSelect?: () => void;
  tone?: string;
  destructive?: boolean;
}

export interface RowMenuProps {
  actions?: RowMenuAction[];
  items?: RowMenuAction[];
}

export function RowMenu({ actions, items }: RowMenuProps) {
  const [open, setOpen] = useState(false);
  const list = actions || items || [];

  return (
    <div className="relative flex justify-end">
      <button
        type="button"
        aria-label="Row actions"
        aria-expanded={open}
        onClick={(e) => {
          e.stopPropagation();
          setOpen((v) => !v);
        }}
        className="inline-flex h-8 w-8 items-center justify-center rounded border border-transparent text-slate-400 transition-colors duration-150 ease-out hover:border-slate-200 hover:bg-slate-50 hover:text-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:hover:border-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200">
        <MoreHorizontalIcon className="h-4 w-4" />
      </button>
      {open && (
        <>
          <div
            className="fixed inset-0 z-20"
            onClick={(e) => {
              e.stopPropagation();
              setOpen(false);
            }}
          />
          <div className="absolute right-0 top-9 z-30 w-52 rounded border border-slate-200 bg-white p-1 shadow-pop dark:border-slate-700 dark:bg-slate-900">
            {list.map((action) => {
              const isDestructive = action.destructive || action.tone === 'danger';
              return (
                <button
                  key={action.label}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setOpen(false);
                    if (action.onClick) action.onClick();
                    else if (action.onSelect) action.onSelect();
                  }}
                  className={cn(
                    'flex w-full items-center gap-2 rounded px-2 py-1.5 text-left text-xs font-medium transition-colors duration-150 ease-out',
                    isDestructive
                      ? 'text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-500/10'
                      : 'text-slate-600 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-800'
                  )}>
                  {action.icon}
                  {action.label}
                </button>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}