import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { CornerDownLeftIcon, SearchIcon } from 'lucide-react';
import { navItems } from './navItems';
import { bookings } from '../../data/bookings';
import { drivers } from '../../data/drivers';
import { vehicles } from '../../data/fleet';
import { routes } from '../../data/routes';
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
  onClose



}: {open: boolean;onClose: () => void;}) {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');

  const entries = useMemo<Entry[]>(
    () => [
    ...navItems.map((n) => ({
      id: `nav-${n.to}`,
      label: n.label,
      meta: n.to,
      group: 'Navigate',
      to: n.to
    })),
    ...drivers.slice(0, 8).map((d) => ({
      id: d.id,
      label: d.fullName,
      meta: `${d.licenseNo} · Class ${d.licenseClass}`,
      group: 'Drivers',
      to: '/drivers'
    })),
    ...vehicles.slice(0, 8).map((v) => ({
      id: v.id,
      label: v.registrationNo,
      meta: `${v.make} ${v.model} · ${v.status.replace('_', ' ')}`,
      group: 'Fleet',
      to: '/fleet'
    })),
    ...routes.map((r) => ({
      id: r.id,
      label: `Route ${r.routeNumber} — ${r.name}`,
      meta: `${r.distanceKm} km · ${r.halts.length} halts`,
      group: 'Routes',
      to: '/routes'
    })),
    ...bookings.slice(0, 8).map((b) => ({
      id: b.id,
      label: b.bookingRef,
      meta: `${b.passengerName} · Seat ${b.seatNo}`,
      group: 'Bookings',
      to: '/bookings'
    }))],

    []
  );

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = q ?
    entries.filter(
      (e) =>
      e.label.toLowerCase().includes(q) || e.meta.toLowerCase().includes(q)
    ) :
    entries.filter((e) => e.group === 'Navigate');
    return list.slice(0, 12);
  }, [entries, query]);

  const go = (to: string) => {
    navigate(to);
    setQuery('');
    onClose();
  };

  return (
    <AnimatePresence>
      {open &&
      <div className="fixed inset-0 z-[60] flex items-start justify-center p-4 sm:pt-24">
          <motion.div
          className="absolute inset-0 bg-slate-900/50 dark:bg-black/60"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={FADE}
          onClick={onClose} />
        
          <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Global search"
          className="relative w-full max-w-xl overflow-hidden rounded-lg border border-slate-200 bg-white shadow-pop dark:border-slate-800 dark:bg-slate-900"
          initial={{ opacity: 0, scale: 0.97, y: -8 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.97, y: -6 }}
          transition={POP}>
          
            <div className="flex items-center gap-2 border-b border-slate-200 px-4 dark:border-slate-800">
              <SearchIcon className="h-4 w-4 text-slate-400" />
              <input
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && results[0]) go(results[0].to);
                if (e.key === 'Escape') onClose();
              }}
              placeholder="Search drivers, buses, routes, bookings…"
              aria-label="Search drivers, buses, routes, bookings"
              className="h-12 flex-1 bg-transparent text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none dark:text-slate-100" />
            
              <kbd className="rounded border border-slate-200 px-1.5 py-0.5 text-[10px] font-semibold text-slate-400 dark:border-slate-700">
                ESC
              </kbd>
            </div>
            <ul className="rr-scroll max-h-80 overflow-y-auto p-2">
              {results.length === 0 &&
            <li className="px-3 py-8 text-center text-sm text-slate-500 dark:text-slate-400">
                  No matches for “{query}”.
                </li>
            }
              {results.map((entry, idx) =>
            <li key={entry.id}>
                  <button
                type="button"
                onClick={() => go(entry.to)}
                className={cn(
                  'group flex w-full items-center justify-between gap-3 rounded px-3 py-2 text-left transition-colors duration-150 ease-out hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:hover:bg-slate-800',
                  idx === 0 && 'bg-slate-50 dark:bg-slate-800/60'
                )}>
                
                    <span className="min-w-0">
                      <span className="block truncate text-sm font-medium text-slate-800 dark:text-slate-100">
                        {entry.label}
                      </span>
                      <span className="block truncate text-xs text-slate-500 dark:text-slate-400">
                        {entry.meta}
                      </span>
                    </span>
                    <span className="flex shrink-0 items-center gap-2">
                      <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-slate-500 dark:bg-slate-800 dark:text-slate-400">
                        {entry.group}
                      </span>
                      <CornerDownLeftIcon className="h-3.5 w-3.5 text-slate-300 opacity-0 transition-opacity duration-150 ease-out group-hover:opacity-100" />
                    </span>
                  </button>
                </li>
            )}
            </ul>
          </motion.div>
        </div>
      }
    </AnimatePresence>);

}