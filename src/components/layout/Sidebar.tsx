import React from 'react';
import { NavLink } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  BusFrontIcon,
  ChevronsLeftIcon,
  ChevronsRightIcon,
  LogOutIcon,
  MoonIcon,
  SettingsIcon,
  SunIcon,
  XIcon } from
'lucide-react';
import { navItems } from './navItems';
import { useTheme } from '../../contexts/ThemeContext';
import { cn } from '../../utils/cn';
import { DRAWER, FADE } from '../../utils/motion';

interface SidebarProps {
  collapsed: boolean;
  onToggleCollapsed: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

function NavList({
  collapsed,
  onNavigate



}: {collapsed: boolean;onNavigate?: () => void;}) {
  return (
    <nav className="rr-scroll flex-1 space-y-1 overflow-y-auto px-2 py-3">
      {navItems.map((item) => {
        const Icon = item.icon;
        return (
          <NavLink
            key={item.to}
            to={item.to}
            onClick={onNavigate}
            title={collapsed ? item.label : undefined}
            className={({ isActive }) =>
            cn(
              'group relative flex items-center gap-3 rounded px-2.5 py-2 text-sm font-medium transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500',
              isActive ?
              'bg-blue-600 text-white' :
              'text-slate-300 hover:bg-slate-800 hover:text-white',
              collapsed && 'justify-center px-0'
            )
            }>
            
            {({ isActive }) =>
            <>
                <Icon
                className={cn(
                  'h-[18px] w-[18px] shrink-0',
                  isActive ? 'text-white' : 'text-slate-400 group-hover:text-white'
                )} />
              
                {!collapsed &&
              <span className="min-w-0 flex-1 truncate">{item.shortLabel}</span>
              }
                {!collapsed && item.badge &&
              <span
                className={cn(
                  'rounded px-1.5 py-0.5 text-[11px] font-semibold tabular-nums',
                  isActive ?
                  'bg-white/20 text-white' :
                  'bg-amber-500/15 text-amber-300'
                )}>
                
                    {item.badge}
                  </span>
              }
                {collapsed && item.badge &&
              <span className="absolute right-2 top-1.5 h-1.5 w-1.5 rounded-full bg-amber-400" />
              }
              </>
            }
          </NavLink>);

      })}
    </nav>);

}

function Brand({ collapsed }: {collapsed: boolean;}) {
  return (
    <div
      className={cn(
        'flex items-center gap-2.5 border-b border-slate-800 px-4 py-4',
        collapsed && 'justify-center px-0'
      )}>
      
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded bg-blue-600">
        <BusFrontIcon className="h-5 w-5 text-white" />
      </span>
      {!collapsed &&
      <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-white">Rapid Route</p>
          <span className="mt-0.5 inline-block rounded border border-slate-700 bg-slate-800 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-slate-300">
            Enterprise
          </span>
        </div>
      }
    </div>);

}

function Footer({ collapsed }: {collapsed: boolean;}) {
  const { theme, toggleTheme } = useTheme();
  return (
    <div className="border-t border-slate-800 p-2">
      <button
        type="button"
        onClick={toggleTheme}
        className={cn(
          'mb-1 flex w-full items-center gap-3 rounded px-2.5 py-2 text-sm font-medium text-slate-300 transition-colors duration-150 ease-out hover:bg-slate-800 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500',
          collapsed && 'justify-center px-0'
        )}>
        
        {theme === 'light' ?
        <MoonIcon className="h-[18px] w-[18px] shrink-0 text-slate-400" /> :

        <SunIcon className="h-[18px] w-[18px] shrink-0 text-amber-400" />
        }
        {!collapsed && <span>{theme === 'light' ? 'Dark mode' : 'Light mode'}</span>}
      </button>
      <div
        className={cn(
          'flex items-center gap-2.5 rounded px-2 py-2',
          collapsed && 'justify-center px-0'
        )}>
        
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded bg-slate-700 text-xs font-semibold text-white">
          AD
        </span>
        {!collapsed &&
        <div className="min-w-0 flex-1">
            <p className="truncate text-xs font-semibold text-white">Ashan Dias</p>
            <p className="truncate text-[11px] text-slate-400">Network Administrator</p>
          </div>
        }
        {!collapsed &&
        <div className="flex items-center gap-1">
            <button
            type="button"
            aria-label="Account settings"
            className="rounded p-1 text-slate-400 transition-colors duration-150 ease-out hover:bg-slate-800 hover:text-white">
            
              <SettingsIcon className="h-4 w-4" />
            </button>
            <button
            type="button"
            aria-label="Sign out"
            className="rounded p-1 text-slate-400 transition-colors duration-150 ease-out hover:bg-slate-800 hover:text-white">
            
              <LogOutIcon className="h-4 w-4" />
            </button>
          </div>
        }
      </div>
    </div>);

}

export function Sidebar({
  collapsed,
  onToggleCollapsed,
  mobileOpen,
  onCloseMobile
}: SidebarProps) {
  return (
    <>
      <aside
        className={cn(
          'sticky top-0 hidden h-screen shrink-0 flex-col bg-slate-900 transition-[width] duration-200 ease-out lg:flex',
          collapsed ? 'w-[68px]' : 'w-64'
        )}>
        
        <Brand collapsed={collapsed} />
        <NavList collapsed={collapsed} />
        <button
          type="button"
          onClick={onToggleCollapsed}
          className={cn(
            'mx-2 mb-1 flex items-center gap-3 rounded px-2.5 py-2 text-xs font-semibold text-slate-400 transition-colors duration-150 ease-out hover:bg-slate-800 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500',
            collapsed && 'justify-center px-0'
          )}>
          
          {collapsed ?
          <ChevronsRightIcon className="h-[18px] w-[18px]" /> :

          <>
              <ChevronsLeftIcon className="h-[18px] w-[18px]" />
              Collapse
            </>
          }
        </button>
        <Footer collapsed={collapsed} />
      </aside>

      <AnimatePresence>
        {mobileOpen &&
        <div className="fixed inset-0 z-50 lg:hidden">
            <motion.div
            className="absolute inset-0 bg-slate-900/60"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={FADE}
            onClick={onCloseMobile} />
          
            <motion.div
            className="relative flex h-full w-[272px] flex-col bg-slate-900"
            initial={{ x: -280 }}
            animate={{ x: 0 }}
            exit={{ x: -280 }}
            transition={DRAWER}>
            
              <button
              type="button"
              onClick={onCloseMobile}
              aria-label="Close navigation"
              className="absolute right-2 top-4 rounded p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white">
              
                <XIcon className="h-4 w-4" />
              </button>
              <Brand collapsed={false} />
              <NavList collapsed={false} onNavigate={onCloseMobile} />
              <Footer collapsed={false} />
            </motion.div>
          </div>
        }
      </AnimatePresence>
    </>);

}