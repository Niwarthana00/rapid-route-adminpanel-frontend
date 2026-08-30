import React, { useEffect, useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
import { CommandPalette } from './CommandPalette';
import { fleetApi } from '../../services/api';

export interface AppLayoutProps {
  defaultCollapsed?: boolean;
}

export function AppLayout({ defaultCollapsed = false }: AppLayoutProps) {
  const [collapsed, setCollapsed] = useState(defaultCollapsed);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [emergencyCount, setEmergencyCount] = useState(0);

  useEffect(() => {
    const fetchFleetStatus = async () => {
      try {
        const list = await fleetApi.getVehicles();
        const count = list.filter(
          (v) => v.status === 'REPAIR' || v.status === 'MAINTENANCE'
        ).length;
        setEmergencyCount(count);
      } catch (err) {
        console.error('Failed to load fleet status for header:', err);
      }
    };
    fetchFleetStatus();
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((v) => !v);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <div className="flex min-h-screen w-full bg-slate-50 text-slate-900 dark:bg-ink dark:text-slate-100">
      <Sidebar
        collapsed={collapsed}
        onToggleCollapsed={() => setCollapsed((v) => !v)}
        mobileOpen={mobileOpen}
        onCloseMobile={() => setMobileOpen(false)}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <Header
          onOpenMobileNav={() => setMobileOpen(true)}
          onOpenSearch={() => setSearchOpen(true)}
          emergencyCount={emergencyCount}
        />

        <main className="mx-auto w-full max-w-[1800px] flex-1 px-4 py-6 sm:px-6 sm:py-8">
          <Outlet />
        </main>
      </div>
      <CommandPalette open={searchOpen} onClose={() => setSearchOpen(false)} />
    </div>
  );
}

// Alias for backwards compatibility
export const AppShell = AppLayout;
