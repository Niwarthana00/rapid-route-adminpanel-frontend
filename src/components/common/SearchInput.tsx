import React from 'react';
import { SearchIcon, XIcon } from 'lucide-react';
import { cn } from '../../utils/cn';

export interface SearchInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  value: string;
  onChangeValue: (value: string) => void;
  placeholder?: string;
  shortcut?: string;
  className?: string;
  onClear?: () => void;
}

export function SearchInput({
  value,
  onChangeValue,
  placeholder = 'Search records…',
  shortcut,
  className,
  onClear,
  ...props
}: SearchInputProps) {
  return (
    <div className={cn('relative flex items-center', className)}>
      <SearchIcon className="pointer-events-none absolute left-3 h-4 w-4 text-slate-400 dark:text-slate-500" />
      <input
        type="text"
        value={value}
        onChange={(e) => onChangeValue(e.target.value)}
        placeholder={placeholder}
        className="h-9 w-full rounded border border-slate-200 bg-white pl-9 pr-8 text-sm text-slate-900 placeholder-slate-400 transition-colors duration-150 ease-out focus:border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:placeholder-slate-500 dark:focus:border-blue-500 dark:focus:ring-blue-500"
        {...props}
      />
      {value ? (
        <button
          type="button"
          onClick={() => {
            onChangeValue('');
            onClear?.();
          }}
          className="absolute right-2.5 rounded p-0.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200"
          aria-label="Clear search"
        >
          <XIcon className="h-3.5 w-3.5" />
        </button>
      ) : shortcut ? (
        <kbd className="pointer-events-none absolute right-2.5 hidden rounded border border-slate-200 bg-slate-100 px-1.5 py-0.5 text-[10px] font-semibold text-slate-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400 sm:inline-block">
          {shortcut}
        </kbd>
      ) : null}
    </div>
  );
}
