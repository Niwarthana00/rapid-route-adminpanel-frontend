import React from 'react';
import { cn } from '../../utils/cn';

interface SwitchProps {
  checked: boolean;
  onChange: (next: boolean) => void;
  label?: string;
  'aria-label'?: string;
  hideLabel?: boolean;
  disabled?: boolean;
}

export function Switch({
  checked,
  onChange,
  label,
  'aria-label': ariaLabel,
  hideLabel = true,
  disabled,
}: SwitchProps) {
  const effectiveLabel = label || ariaLabel || 'Toggle switch';

  return (
    <label className="inline-flex items-center gap-2">
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={effectiveLabel}
        disabled={disabled}
        onClick={() => onChange(!checked)}
        className={cn(
          'relative inline-flex h-5 w-9 shrink-0 items-center rounded-full border transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-1 disabled:opacity-50 dark:focus-visible:ring-offset-slate-900',
          checked
            ? 'border-blue-600 bg-blue-600'
            : 'border-slate-300 bg-slate-200 dark:border-slate-600 dark:bg-slate-700'
        )}>
        <span
          className={cn(
            'ml-0.5 h-4 w-4 rounded-full bg-white shadow transition-transform duration-150 ease-out',
            checked ? 'translate-x-4' : 'translate-x-0'
          )}
        />
      </button>
      {!hideLabel && (
        <span className="text-sm text-slate-600 dark:text-slate-300">
          {effectiveLabel}
        </span>
      )}
    </label>
  );
}