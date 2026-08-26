import React, { useState } from 'react';
import { ArrowRightIcon, CrownIcon, TicketIcon, UsersRoundIcon } from 'lucide-react';
import { PageHeader } from '../components/ui/PageHeader';
import { Panel } from '../components/ui/Panel';
import { StatCard } from '../components/ui/StatCard';
import { StatusBadge } from '../components/ui/StatusBadge';
import { Button } from '../components/ui/Button';
import { Tabs } from '../components/ui/Tabs';
import { Column, DataTable } from '../components/ui/DataTable';
import { RowMenu } from '../components/ui/RowMenu';
import { Select } from '../components/ui/Field';
import { SeatMap } from '../components/bookings/SeatMap';
import { CancelBookingModal, TicketModal } from '../components/bookings/BookingModals';
import { bookings as seedBookings, passengers, seatMap } from '../data/bookings';
import { Booking, Passenger } from '../types/biz';
import { dateTime, lkr, num, pct, shortDate } from '../utils/format';

export function Bookings() {
  const [tab, setTab] = useState('inventory');
  const [rows, setRows] = useState<Booking[]>(seedBookings);
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [ticket, setTicket] = useState<Booking | null>(null);
  const [cancelTarget, setCancelTarget] = useState<Booking | null>(null);

  const cancel = (id: string, reason: string) =>
  setRows((prev) =>
  prev.map((b) =>
  b.id === id ? { ...b, status: 'CANCELLED' as const, cancelReason: reason } : b
  )
  );

  const filtered = rows.filter(
    (b) => statusFilter === 'ALL' || b.status === statusFilter
  );

  const confirmed = rows.filter((b) => b.status === 'CONFIRMED').length;
  const booked = seatMap.filter((s) => s.booked).length;
  const revenue = rows.
  filter((b) => b.status !== 'CANCELLED').
  reduce((sum, b) => sum + b.fareLkr, 0);

  const bookingColumns: Column<Booking>[] = [
  {
    key: 'ref',
    header: 'Booking ref',
    alwaysVisible: true,
    sortValue: (b) => b.bookingRef,
    render: (b) =>
    <span className="font-mono text-xs font-semibold tabular-nums text-slate-900 dark:text-slate-100">
          {b.bookingRef}
        </span>

  },
  {
    key: 'passenger',
    header: 'Passenger',
    sortValue: (b) => b.passengerName,
    render: (b) =>
    <div>
          <p className="font-semibold text-slate-900 dark:text-slate-100">
            {b.passengerName}
          </p>
          <p className="text-xs tabular-nums text-slate-500">{b.passengerPhone}</p>
        </div>

  },
  {
    key: 'trip',
    header: 'Trip',
    sortValue: (b) => b.serviceDate,
    render: (b) =>
    <div>
          <p className="text-slate-800 dark:text-slate-200">
            {b.routeNumber} · {b.routeName}
          </p>
          <p className="text-xs tabular-nums text-slate-500">{shortDate(b.serviceDate)}</p>
        </div>

  },
  {
    key: 'seat',
    header: 'Seat',
    align: 'center',
    sortValue: (b) => b.seatNo,
    render: (b) =>
    <span className="rounded border border-slate-200 px-1.5 py-0.5 text-xs font-semibold tabular-nums text-slate-700 dark:border-slate-700 dark:text-slate-300">
          {b.seatNo}
        </span>

  },
  {
    key: 'journey',
    header: 'Journey',
    render: (b) =>
    <span className="flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-400">
          <span className="max-w-[120px] truncate">{b.boardingHalt}</span>
          <ArrowRightIcon className="h-3 w-3 shrink-0 text-slate-400" />
          <span className="max-w-[120px] truncate">{b.alightingHalt}</span>
        </span>

  },
  {
    key: 'fare',
    header: 'Fare',
    align: 'right',
    sortValue: (b) => b.fareLkr,
    render: (b) =>
    <span className="font-semibold tabular-nums text-slate-900 dark:text-slate-100">
          {lkr(b.fareLkr)}
        </span>

  },
  {
    key: 'status',
    header: 'Status',
    sortValue: (b) => b.status,
    render: (b) => <StatusBadge label={b.status} />
  },
  {
    key: 'bookedAt',
    header: 'Booked at',
    align: 'right',
    sortValue: (b) => b.bookedAt,
    render: (b) =>
    <span className="text-xs tabular-nums text-slate-500">{dateTime(b.bookedAt)}</span>

  },
  {
    key: 'actions',
    header: '',
    align: 'right',
    alwaysVisible: true,
    render: (b) =>
    <RowMenu
      actions={[
      { label: 'View ticket details', onSelect: () => setTicket(b) },
      {
        label: 'Cancel booking',
        onSelect: () => setCancelTarget(b),
        destructive: true
      }]
      } />


  }];


  const passengerColumns: Column<Passenger>[] = [
  {
    key: 'name',
    header: 'Passenger',
    alwaysVisible: true,
    sortValue: (p) => p.fullName,
    render: (p) =>
    <div>
          <p className="font-semibold text-slate-900 dark:text-slate-100">{p.fullName}</p>
          <p className="text-xs text-slate-500">{p.email}</p>
        </div>

  },
  { key: 'phone', header: 'Phone', render: (p) => <span className="tabular-nums">{p.phone}</span> },
  {
    key: 'tier',
    header: 'Loyalty tier',
    sortValue: (p) => p.tier,
    render: (p) => <StatusBadge label={p.tier} />
  },
  {
    key: 'trips',
    header: 'Total trips',
    align: 'right',
    sortValue: (p) => p.totalTrips,
    render: (p) => <span className="tabular-nums">{num(p.totalTrips)}</span>
  },
  {
    key: 'spent',
    header: 'Total spent',
    align: 'right',
    sortValue: (p) => p.totalSpentLkr,
    render: (p) =>
    <span className="font-semibold tabular-nums text-slate-900 dark:text-slate-100">
          {lkr(p.totalSpentLkr)}
        </span>

  },
  {
    key: 'points',
    header: 'Points',
    align: 'right',
    sortValue: (p) => p.loyaltyPoints,
    render: (p) => <span className="tabular-nums">{num(p.loyaltyPoints)}</span>
  },
  {
    key: 'joined',
    header: 'Member since',
    align: 'right',
    sortValue: (p) => p.joinedAt,
    render: (p) =>
    <span className="text-xs tabular-nums text-slate-500">{shortDate(p.joinedAt)}</span>

  }];


  return (
    <div className="space-y-6">
      <PageHeader
        title="Bookings, Seat Maps & Passenger Loyalty"
        subtitle="biz.bookings inventory with live seat occupancy and the passenger loyalty directory."
        actions={<Button variant="primary">New counter booking</Button>} />
      

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Confirmed bookings"
          value={num(confirmed)}
          hint={`${rows.length} bookings in the current window`}
          icon={<TicketIcon className="h-4 w-4" />} />
        
        <StatCard
          label="Seats sold on selected trip"
          value={`${booked} / ${seatMap.length}`}
          hint={`${pct(booked / seatMap.length * 100, 0)} load factor`}
          live />
        
        <StatCard
          label="Booked fare value"
          value={lkr(revenue)}
          hint="Excludes cancelled bookings" />
        
        <StatCard
          label="Loyalty members"
          value={num(passengers.length)}
          hint={`${passengers.filter((p) => p.tier === 'PLATINUM' || p.tier === 'GOLD').length} gold or above`}
          icon={<CrownIcon className="h-4 w-4" />} />
        
      </div>

      <Tabs
        items={[
        { id: 'inventory', label: 'Live seat inventory' },
        { id: 'bookings', label: 'Master bookings', count: rows.length },
        { id: 'crm', label: 'Passenger CRM & loyalty', count: passengers.length }]
        }
        value={tab}
        onChange={setTab} />
      

      {tab === 'inventory' &&
      <Panel
        title="TRP-20260825-0011 · Route 138 · WP ND-4829"
        description="Live seat inventory streamed from the on-board ticketing unit."
        actions={<StatusBadge label="IN_PROGRESS" />}>
        
          <SeatMap />
        </Panel>
      }

      {tab === 'bookings' &&
      <Panel bodyClassName="p-0">
          <DataTable
          rows={filtered}
          columns={bookingColumns}
          rowKey={(b) => b.id}
          searchValue={(b) =>
          `${b.bookingRef} ${b.passengerName} ${b.passengerPhone} ${b.routeNumber} ${b.seatNo}`
          }
          searchPlaceholder="Search booking ref, passenger or seat…"
          pageSize={8}
          toolbarLeft={
          <Select
            aria-label="Booking status filter"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="w-[150px]">
            
                <option value="ALL">All statuses</option>
                {['PENDING', 'CONFIRMED', 'CANCELLED', 'COMPLETED', 'NO_SHOW'].map((s) =>
            <option key={s} value={s}>
                    {s.replace('_', ' ')}
                  </option>
            )}
              </Select>
          } />
        
        </Panel>
      }

      {tab === 'crm' &&
      <div className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {(['PLATINUM', 'GOLD', 'SILVER', 'BRONZE'] as const).map((tier) => {
            const members = passengers.filter((p) => p.tier === tier);
            const spend = members.reduce((s, p) => s + p.totalSpentLkr, 0);
            return (
              <div
                key={tier}
                className="rounded-lg border border-slate-200 bg-white p-4 shadow-card dark:border-slate-800 dark:bg-slate-900">
                
                  <div className="flex items-center justify-between">
                    <StatusBadge label={tier} />
                    <UsersRoundIcon className="h-4 w-4 text-slate-400" />
                  </div>
                  <p className="mt-3 text-2xl font-semibold tabular-nums text-slate-900 dark:text-slate-50">
                    {members.length}
                  </p>
                  <p className="mt-1 text-xs tabular-nums text-slate-500 dark:text-slate-400">
                    {lkr(spend, true)} lifetime spend
                  </p>
                </div>);

          })}
          </div>
          <Panel bodyClassName="p-0" title="Passenger directory">
            <DataTable
            rows={passengers}
            columns={passengerColumns}
            rowKey={(p) => p.id}
            searchValue={(p) => `${p.fullName} ${p.phone} ${p.email} ${p.tier}`}
            searchPlaceholder="Search passenger, phone or email…"
            pageSize={8} />
          
          </Panel>
        </div>
      }

      <TicketModal booking={ticket} onClose={() => setTicket(null)} />
      <CancelBookingModal
        booking={cancelTarget}
        onClose={() => setCancelTarget(null)}
        onConfirm={cancel} />
      
    </div>);

}