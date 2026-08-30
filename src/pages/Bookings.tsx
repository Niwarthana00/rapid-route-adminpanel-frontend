import React, { useEffect, useState } from 'react';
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
import { Booking, Passenger, Seat } from '../types/biz';
import { bookingsApi } from '../services/api';
import { dateTime, lkr, num, pct, shortDate } from '../utils/format';

export function Bookings() {
  const [tab, setTab] = useState('inventory');
  const [rows, setRows] = useState<Booking[]>([]);
  const [passengers, setPassengers] = useState<Passenger[]>([]);
  const [seatMap, setSeatMap] = useState<Seat[]>([]);
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [ticket, setTicket] = useState<Booking | null>(null);
  const [cancelTarget, setCancelTarget] = useState<Booking | null>(null);

  const loadBookingsData = async () => {
    try {
      const [bkList, psgList, seatList] = await Promise.all([
        bookingsApi.getBookings(),
        bookingsApi.getPassengers(),
        bookingsApi.getSeatLayout(),
      ]);
      setRows(bkList);
      setPassengers(psgList);
      setSeatMap(seatList);
    } catch (err) {
      console.error('Error loading bookings:', err);
    }
  };

  useEffect(() => {
    loadBookingsData();
  }, []);

  const handleCancelBooking = async (id: string, reason: string) => {
    try {
      await bookingsApi.cancelBooking(id, reason);
      setRows((prev) =>
        prev.map((b) =>
          b.id === id ? { ...b, status: 'CANCELLED' as const, cancelReason: reason } : b
        )
      );
      setCancelTarget(null);
    } catch (err) {
      console.error('Failed to cancel booking:', err);
    }
  };

  const filtered = rows.filter(
    (b) => statusFilter === 'ALL' || b.status === statusFilter
  );

  const confirmed = rows.filter((b) => b.status === 'CONFIRMED').length;
  const bookedCount = seatMap.filter((s) => s.booked).length;
  const revenue = rows
    .filter((b) => b.status !== 'CANCELLED')
    .reduce((sum, b) => sum + (b.fareLkr || 0), 0);

  const bookingColumns: Column<Booking>[] = [
    {
      key: 'ref',
      header: 'Booking ref',
      alwaysVisible: true,
      sortValue: (b) => b.bookingRef,
      render: (b) => (
        <span className="font-mono text-xs font-semibold tabular-nums text-slate-900 dark:text-slate-100">
          {b.bookingRef}
        </span>
      ),
    },
    {
      key: 'passenger',
      header: 'Passenger',
      sortValue: (b) => b.passengerName,
      render: (b) => (
        <div>
          <p className="font-semibold text-slate-900 dark:text-slate-100">
            {b.passengerName}
          </p>
          <p className="text-xs tabular-nums text-slate-500">{b.passengerPhone}</p>
        </div>
      ),
    },
    {
      key: 'trip',
      header: 'Trip',
      sortValue: (b) => b.serviceDate,
      render: (b) => (
        <div>
          <p className="text-slate-800 dark:text-slate-200">
            {b.routeNumber} · {b.routeName}
          </p>
          <p className="text-xs tabular-nums text-slate-500">{shortDate(b.serviceDate)}</p>
        </div>
      ),
    },
    {
      key: 'seat',
      header: 'Seat',
      align: 'center',
      sortValue: (b) => b.seatNo,
      render: (b) => (
        <span className="rounded border border-slate-200 px-1.5 py-0.5 text-xs font-semibold tabular-nums text-slate-700 dark:border-slate-700 dark:text-slate-300">
          {b.seatNo}
        </span>
      ),
    },
    {
      key: 'journey',
      header: 'Journey',
      render: (b) => (
        <span className="flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-400">
          <span className="max-w-[120px] truncate">{b.boardingHalt}</span>
          <ArrowRightIcon className="h-3 w-3 shrink-0 text-slate-400" />
          <span className="max-w-[120px] truncate">{b.alightingHalt}</span>
        </span>
      ),
    },
    {
      key: 'fare',
      header: 'Fare',
      align: 'right',
      sortValue: (b) => b.fareLkr,
      render: (b) => (
        <span className="font-semibold tabular-nums text-slate-900 dark:text-slate-100">
          {lkr(b.fareLkr)}
        </span>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      sortValue: (b) => b.status,
      render: (b) => <StatusBadge label={b.status} />,
    },
    {
      key: 'bookedAt',
      header: 'Booked at',
      sortValue: (b) => b.bookedAt,
      render: (b) => (
        <span className="text-xs tabular-nums text-slate-500">
          {dateTime(b.bookedAt)}
        </span>
      ),
    },
    {
      key: 'actions',
      header: '',
      align: 'right',
      render: (b) => (
        <RowMenu
          items={[
            {
              label: 'View boarding pass',
              onClick: () => setTicket(b),
            },
            ...(b.status !== 'CANCELLED'
              ? [
                  {
                    label: 'Cancel booking',
                    tone: 'danger' as const,
                    onClick: () => setCancelTarget(b),
                  },
                ]
              : []),
          ]}
        />
      ),
    },
  ];

  const passengerColumns: Column<Passenger>[] = [
    {
      key: 'name',
      header: 'Passenger',
      alwaysVisible: true,
      sortValue: (p) => p.fullName,
      render: (p) => (
        <div>
          <p className="font-semibold text-slate-900 dark:text-slate-100">{p.fullName}</p>
          <p className="text-xs tabular-nums text-slate-500">{p.phone}</p>
        </div>
      ),
    },
    {
      key: 'tier',
      header: 'Loyalty tier',
      sortValue: (p) => p.tier,
      render: (p) => (
        <StatusBadge
          label={p.tier}
          tone={
            p.tier === 'PLATINUM'
              ? 'info'
              : p.tier === 'GOLD'
              ? 'warning'
              : p.tier === 'SILVER'
              ? 'neutral'
              : 'neutral'
          }
          icon={<CrownIcon className="h-3 w-3" />}
        />
      ),
    },
    {
      key: 'trips',
      header: 'Trips taken',
      align: 'right',
      sortValue: (p) => p.totalTrips,
      render: (p) => <span className="tabular-nums font-medium">{p.totalTrips}</span>,
    },
    {
      key: 'spent',
      header: 'Lifetime spend',
      align: 'right',
      sortValue: (p) => p.totalSpentLkr,
      render: (p) => (
        <span className="font-semibold tabular-nums text-slate-900 dark:text-slate-100">
          {lkr(p.totalSpentLkr)}
        </span>
      ),
    },
    {
      key: 'points',
      header: 'Loyalty points',
      align: 'right',
      sortValue: (p) => p.loyaltyPoints,
      render: (p) => (
        <span className="font-mono text-xs tabular-nums text-blue-600 dark:text-blue-400 font-semibold">
          {num(p.loyaltyPoints)} pts
        </span>
      ),
    },
    {
      key: 'joined',
      header: 'Member since',
      sortValue: (p) => p.joinedAt,
      render: (p) => (
        <span className="text-xs tabular-nums text-slate-500">
          {shortDate(p.joinedAt)}
        </span>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Bookings, Seat Allocation & Passenger Loyalty"
        subtitle="Live seat inventory visualization, ticket issuance, cancellation workflows and passenger loyalty tier ledger."
        actions={
          <Button variant="primary" onClick={() => setTab('seatmap')}>
            <TicketIcon className="h-4 w-4" />
            Inspect live seat map
          </Button>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Total bookings ledger"
          value={num(rows.length)}
          hint={`${confirmed} confirmed · ${rows.length - confirmed} pending/cancelled`}
          icon={<TicketIcon className="h-4 w-4" />}
        />
        <StatCard
          label="Confirmed ticket revenue"
          value={lkr(revenue, true)}
          delta={{ value: '8.4%', positive: true, caption: 'vs last shift' }}
          icon={<TicketIcon className="h-4 w-4" />}
        />
        <StatCard
          label="Live bus load factor"
          value={pct(seatMap.length > 0 ? (bookedCount / seatMap.length) * 100 : 0, 0)}
          hint={`${bookedCount} of ${seatMap.length} seats occupied`}
          live
          icon={<UsersRoundIcon className="h-4 w-4" />}
        />
        <StatCard
          label="Loyalty members active"
          value={num(passengers.length)}
          hint="Gold & Platinum passenger tier"
          icon={<CrownIcon className="h-4 w-4 text-amber-500" />}
        />
      </div>

      <Panel bodyClassName="p-0">
        <div className="border-b border-slate-200 px-4 py-3 dark:border-slate-800">
          <Tabs
            active={tab}
            onChange={setTab}
            tabs={[
              { id: 'inventory', label: 'Ticket Bookings Ledger', count: rows.length },
              { id: 'seatmap', label: 'Interactive Seat Map (WP NA-7741)' },
              { id: 'loyalty', label: 'Frequent Commuter Loyalty', count: passengers.length },
            ]}
          />
        </div>

        {tab === 'inventory' ? (
          <div>
            <div className="flex items-center gap-3 border-b border-slate-100 px-4 py-3 dark:border-slate-800">
              <span className="text-xs font-semibold text-slate-500">Booking status:</span>
              <Select
                className="w-40"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}>
                <option value="ALL">All states</option>
                <option value="CONFIRMED">Confirmed</option>
                <option value="PENDING">Pending</option>
                <option value="CANCELLED">Cancelled</option>
                <option value="COMPLETED">Completed</option>
                <option value="NO_SHOW">No show</option>
              </Select>
            </div>
            <DataTable
              rows={filtered}
              columns={bookingColumns}
              rowKey={(b) => b.id}
              searchValue={(b) =>
                `${b.bookingRef} ${b.passengerName} ${b.passengerPhone} ${b.routeNumber} ${b.seatNo}`
              }
              searchPlaceholder="Search bookings by ref, passenger, route, seat…"
              pageSize={10}
            />
          </div>
        ) : tab === 'seatmap' ? (
          <div className="p-4 sm:p-6">
            <SeatMap seats={seatMap} />
          </div>
        ) : (
          <DataTable
            rows={passengers}
            columns={passengerColumns}
            rowKey={(p) => p.id}
            searchValue={(p) => `${p.fullName} ${p.phone} ${p.email} ${p.tier}`}
            searchPlaceholder="Search loyalty passengers…"
            pageSize={10}
          />
        )}
      </Panel>

      <TicketModal booking={ticket} onClose={() => setTicket(null)} />

      <CancelBookingModal
        booking={cancelTarget}
        onClose={() => setCancelTarget(null)}
        onConfirm={handleCancelBooking}
      />
    </div>
  );
}