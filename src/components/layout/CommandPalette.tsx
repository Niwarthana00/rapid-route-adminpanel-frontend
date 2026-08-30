import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { CornerDownLeftIcon, SearchIcon } from 'lucide-react';
import { navItems } from './navItems';
import { cn } from '../../utils/cn';
import { FADE, POP } from '../../utils/motion';

interface Entry {
  id: string;
  label: string;
  meta: string;
  group: string;
  to: string;
}

export function CommandPalette({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');

  const entries = useMemo<Entry[]>(
    () => [
      ...navItems.map((n) => ({
        id: `nav-${n.to}`,
        label: n.label,
        meta: n.to,
        group: 'Navigate',
        to: n.to,
      })),
      {
        id: 'action-new-driver',
        label: 'Register new driver',
        meta: 'Compliance & NIC registry',
        group: 'Actions',
        to: '/drivers',
      },
      {
        id: 'action-new-bus',
        label: 'Inspect active fleet vehicles',
        meta: 'Maintenance & Odometer check',
        group: 'Actions',
        to: '/fleet',
      },
      {
        id: 'action-new-route',
        label: 'Explore route corridors & halts',
        meta: 'Transit network geometry',
        group: 'Actions',
        to: '/routes',
      },
      {
        id: 'action-timetable',
        label: 'Dispatcher timetable & trip logs',
        meta: 'Daily schedules & live delays',
        group: 'Actions',
        to: '/schedules',
      },
      {
        id: 'action-finance',
        label: 'Fare tariffs & revenue statement',
        meta: 'Payments & P&L reports',
        group: 'Actions',
        to: '/finance',
      },
      {
        id: 'action-audit',
        label: 'System audit trail & broadcasts',
        meta: 'Security logs & alerts',
        group: 'Actions',
        to: '/system',
      },
    ],
    []
  );

  const filtered = useMemo(() => {
    if (!query.trim()) return entries.slice(0, 14);
    const q = query.toLowerCase();
    return entries.filter(
      (e) =>
        e.label.toLowerCase().includes(q) ||
        e.meta.toLowerCase().includes(q) ||
        e.group.toLowerCase().includes(q)
    );
  }, [entries, query]);

  const select = (to: string) => {
    navigate(to);
    onClose();
    setQuery('');
  };

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex items-start justify-center p-4 pt-[14vh]">
          <motion.div
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={FADE}
            onClick={onClose}
          />
          <motion.div
            className="relative w-full max-w-xl overflow-hidden rounded-lg border border-slate-200 bg-white shadow-pop dark:border-slate-700 dark:bg-slate-900"
            initial={{ opacity: 0, scale: 0.96, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -8 }}
            transition={POP}>
            <div className="flex items-center gap-2 border-b border-slate-200 px-3.5 dark:border-slate-800">
              <SearchIcon className="h-4 w-4 text-slate-400" />
              <input
                autoFocus
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to route, page, driver or action…"
                className="h-12 w-full bg-transparent text-sm text-slate-900 placeholder-slate-400 focus:outline-none dark:text-slate-100 dark:placeholder-slate-500"
              />
              <kbd className="rounded border border-slate-200 bg-slate-100 px-1.5 py-0.5 text-[10px] font-semibold text-slate-500 dark:border-slate-700 dark:bg-slate-800">
                ESC
              </kbd>
            </div>

            <div className="rr-scroll max-h-80 overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <p className="px-3 py-6 text-center text-xs text-slate-400">
                  No matching entities found for "{query}".
                </p>
              ) : (
                <ul className="space-y-0.5">
                  {filtered.map((item) => (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => select(item.to)}
                        className="group flex w-full items-center justify-between rounded px-2.5 py-2 text-left transition-colors duration-150 ease-out hover:bg-blue-600 hover:text-white dark:hover:bg-blue-600">
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-xs font-semibold text-slate-800 group-hover:text-white dark:text-slate-100">
                            {item.label}
                          </p>
                          <p className="truncate text-[11px] text-slate-500 group-hover:text-blue-100 dark:text-slate-400">
                            {item.meta}
                          </p>
                        </div>
                        <div className="ml-3 flex items-center gap-2">
                          <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-slate-500 group-hover:bg-blue-500 group-hover:text-white dark:bg-slate-800 dark:text-slate-400">
                            {item.group}
                          </span>
                          <CornerDownLeftIcon className="h-3.5 w-3.5 text-slate-400 group-hover:text-white" />
                        </div>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}