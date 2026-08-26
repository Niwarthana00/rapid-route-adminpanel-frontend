import {
  BusFrontIcon,
  CalendarClockIcon,
  LayoutDashboardIcon,
  MapIcon,
  ShieldCheckIcon,
  TicketIcon,
  UsersRoundIcon,
  WalletIcon } from
'lucide-react';
import type { LucideIcon } from 'lucide-react';

export interface NavItem {
  to: string;
  label: string;
  shortLabel: string;
  icon: LucideIcon;
  badge?: number;
}

export const navItems: NavItem[] = [
{ to: '/', label: 'Dashboard & Live Operations', shortLabel: 'Dashboard', icon: LayoutDashboardIcon },
{ to: '/drivers', label: 'Driver Management & Compliance', shortLabel: 'Drivers', icon: UsersRoundIcon, badge: 4 },
{ to: '/fleet', label: 'Fleet & Vehicle Maintenance', shortLabel: 'Fleet', icon: BusFrontIcon, badge: 2 },
{ to: '/routes', label: 'Routes & Geographic Halts', shortLabel: 'Routes', icon: MapIcon },
{ to: '/schedules', label: 'Timetable & Live Trips', shortLabel: 'Schedules', icon: CalendarClockIcon },
{ to: '/bookings', label: 'Bookings, Seat Maps & Loyalty', shortLabel: 'Bookings', icon: TicketIcon },
{ to: '/finance', label: 'Fares & Financial Reports', shortLabel: 'Finance', icon: WalletIcon },
{ to: '/system', label: 'System Audit & Notifications', shortLabel: 'System', icon: ShieldCheckIcon }];


export const breadcrumbFor = (pathname: string): string[] => {
  const item = navItems.find((n) => n.to === pathname);
  return ['Rapid Route', item ? item.label : 'Not found'];
};