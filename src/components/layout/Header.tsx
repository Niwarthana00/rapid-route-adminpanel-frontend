import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  BellIcon,
  ChevronRightIcon,
  CircleUserIcon,
  KeyRoundIcon,
  LogOutIcon,
  MenuIcon,
  SearchIcon,
  TriangleAlertIcon,
} from 'lucide-react';
import { breadcrumbFor } from './navItems';
import { HeaderNotification } from '../../types/system';
import { systemApi } from '../../services/api';
import { cn } from '../../utils/cn';
import { FADE } from '../../utils/motion';

interface HeaderProps {
  onOpenMobileNav: () => void;
  onOpenSearch: () => void;
  emergencyCount: number;
}

const TONE_DOT = {
  urgent: 'bg-red-500',
  warning: 'bg-amber-500',
  info: 'bg-blue-500',
};

const POP_TRANSITION = FADE;

export function Header({ onOpenMobileNav, onOpenSearch, emergencyCount }: HeaderProps) {
  const { pathname } = useLocation();
  const crumbs = breadcrumbFor(pathname);
  const [openPanel, setOpenPanel] = useState<'bell' | 'user' | null>(null);
  const [notifications, setNotifications] = useState<HeaderNotification[]>([]);

  useEffect(() => {
    const loadHeaderNotifs = async () => {
      try {
        const notifs = await systemApi.getHeaderNotifications();
        setNotifications(notifs);
      } catch (err) {
        console.error('Failed to load header notifications:', err);
      }
    };
    loadHeaderNotifs();
  }, []);

  const unread = notifications.filter((n) => n.unread).length;

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur dark:border-slate-800 dark:bg-slate-900/95">
      <div className="flex h-16 items-center gap-3 px-4 sm:px-6">
        <button
          type="button"
          onClick={onOpenMobileNav}
          aria-label="Open navigation"
          className="inline-flex h-9 w-9 items-center justify-center rounded border border-slate-200 text-slate-500 hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800 lg:hidden">
          <MenuIcon className="h-4 w-4" />
        </button>

        <nav aria-label="Breadcrumb" className="hidden min-w-0 md:block">
          <ol className="flex items-center gap-1.5 text-sm">
            {crumbs.map((crumb, i) => (
              <li key={crumb} className="flex items-center gap-1.5">
                {i > 0 && <ChevronRightIcon className="h-3.5 w-3.5 text-slate-300" />}
                <span
                  className={cn(
                    'truncate',
                    i === crumbs.length - 1
                      ? 'font-semibold text-slate-900 dark:text-slate-100'
                      : 'text-slate-400'
                  )}>
                  {crumb}
                </span>
              </li>
            ))}
          </ol>
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenSearch}
            className="hidden h-9 w-64 items-center gap-2 rounded border border-slate-200 bg-slate-50 px-2.5 text-left text-sm text-slate-400 transition-colors duration-150 ease-out hover:border-slate-300 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:border-slate-700 dark:bg-slate-800/60 dark:hover:bg-slate-800 md:flex xl:w-80">
            <SearchIcon className="h-4 w-4" />
            <span className="flex-1 truncate">Search anything…</span>
            <kbd className="rounded border border-slate-200 bg-white px-1.5 py-0.5 text-[10px] font-semibold text-slate-500 dark:border-slate-700 dark:bg-slate-900">
              Ctrl K
            </kbd>
          </button>
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Open search"
            className="inline-flex h-9 w-9 items-center justify-center rounded border border-slate-200 text-slate-500 hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800 md:hidden">
            <SearchIcon className="h-4 w-4" />
          </button>

          <Link
            to="/fleet"
            className="inline-flex h-9 items-center gap-1.5 rounded border border-[#FCA5A5] bg-[#FEE2E2] px-2.5 text-xs font-semibold text-[#B91C1C] transition-colors duration-150 ease-out hover:bg-[#FECACA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-300">
            <TriangleAlertIcon className="h-3.5 w-3.5" />
            <span className="tabular-nums">{emergencyCount}</span>
            <span className="hidden sm:inline">Breakdowns</span>
          </Link>

          <div className="relative">
            <button
              type="button"
              aria-label={`Notifications, ${unread} unread`}
              aria-expanded={openPanel === 'bell'}
              onClick={() => setOpenPanel((p) => (p === 'bell' ? null : 'bell'))}
              className="relative inline-flex h-9 w-9 items-center justify-center rounded border border-slate-200 text-slate-500 transition-colors duration-150 ease-out hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800">
              <BellIcon className="h-4 w-4" />
              {unread > 0 && (
                <span className="absolute -right-1 -top-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-blue-600 px-1 text-[10px] font-semibold tabular-nums text-white">
                  {unread}
                </span>
              )}
            </button>
            <AnimatePresence>
              {openPanel === 'bell' && (
                <>
                  <div className="fixed inset-0 z-10" onClick={() => setOpenPanel(null)} />
                  <motion.div
                    initial={{ opacity: 0, y: -6, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -4, scale: 0.98 }}
                    transition={POP_TRANSITION}
                    className="absolute right-0 z-20 mt-2 w-[320px] overflow-hidden rounded border border-slate-200 bg-white shadow-pop dark:border-slate-700 dark:bg-slate-900">
                    <div className="flex items-center justify-between border-b border-slate-200 px-3 py-2.5 dark:border-slate-800">
                      <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                        Notifications
                      </p>
                      <span className="text-[11px] font-semibold text-blue-600 dark:text-blue-400">
                        {unread} unread
                      </span>
                    </div>
                    <ul className="rr-scroll max-h-80 divide-y divide-slate-100 overflow-y-auto dark:divide-slate-800">
                      {notifications.map((n) => (
                        <li
                          key={n.id}
                          className={cn(
                            'flex gap-2.5 px-3 py-2.5',
                            n.unread && 'bg-blue-50/50 dark:bg-blue-500/5'
                          )}>
                          <span
                            className={cn(
                              'mt-1.5 h-2 w-2 shrink-0 rounded-full',
                              TONE_DOT[n.tone]
                            )}
                          />
                          <div className="min-w-0">
                            <p className="text-xs font-semibold text-slate-800 dark:text-slate-100">
                              {n.title}
                            </p>
                            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                              {n.detail}
                            </p>
                            <p className="mt-1 text-[11px] tabular-nums text-slate-400">
                              {n.at}
                            </p>
                          </div>
                        </li>
                      ))}
                    </ul>
                    <Link
                      to="/system"
                      onClick={() => setOpenPanel(null)}
                      className="block border-t border-slate-200 px-3 py-2.5 text-center text-xs font-semibold text-blue-600 hover:bg-slate-50 dark:border-slate-800 dark:text-blue-400 dark:hover:bg-slate-800">
                      Open notification centre
                    </Link>
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </div>

          <div className="relative">
            <button
              type="button"
              aria-label="Account menu"
              aria-expanded={openPanel === 'user'}
              onClick={() => setOpenPanel((p) => (p === 'user' ? null : 'user'))}
              className="flex h-9 items-center gap-2 rounded border border-slate-200 pl-1 pr-2 transition-colors duration-150 ease-out hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800">
              <span className="flex h-7 w-7 items-center justify-center rounded bg-slate-900 text-[11px] font-semibold text-white dark:bg-slate-700">
                AU
              </span>
              <span className="hidden text-xs font-semibold text-slate-700 dark:text-slate-200 sm:block">
                Admin User
              </span>
            </button>
            <AnimatePresence>
              {openPanel === 'user' && (
                <>
                  <div className="fixed inset-0 z-10" onClick={() => setOpenPanel(null)} />
                  <motion.div
                    initial={{ opacity: 0, y: -6, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -4, scale: 0.98 }}
                    transition={POP_TRANSITION}
                    className="absolute right-0 z-20 mt-2 w-56 rounded border border-slate-200 bg-white p-1 shadow-pop dark:border-slate-700 dark:bg-slate-900">
                    <div className="border-b border-slate-100 px-2.5 py-2 dark:border-slate-800">
                      <p className="text-xs font-semibold text-slate-800 dark:text-slate-100">
                        admin@rapidroute.lk
                      </p>
                      <p className="mt-0.5 text-[11px] text-slate-500">
                        ADMIN · Network wide access
                      </p>
                    </div>
                    {[
                      { label: 'Profile & preferences', icon: CircleUserIcon },
                      { label: 'API keys & sessions', icon: KeyRoundIcon },
                      { label: 'Sign out', icon: LogOutIcon },
                    ].map(({ label, icon: Icon }) => (
                      <button
                        key={label}
                        type="button"
                        onClick={() => setOpenPanel(null)}
                        className="flex w-full items-center gap-2 rounded px-2.5 py-1.5 text-left text-xs font-medium text-slate-600 transition-colors duration-150 ease-out hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-800">
                        <Icon className="h-3.5 w-3.5" />
                        {label}
                      </button>
                    ))}
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </header>
  );
}