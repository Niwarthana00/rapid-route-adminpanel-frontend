import React, { useState } from 'react';
import {
  FileSpreadsheetIcon,
  FileTextIcon,
  PlusIcon,
  RotateCcwIcon,
  TrendingUpIcon } from
'lucide-react';
import { PageHeader } from '../components/ui/PageHeader';
import { Panel } from '../components/ui/Panel';
import { StatCard } from '../components/ui/StatCard';
import { StatusBadge } from '../components/ui/StatusBadge';
import { Button } from '../components/ui/Button';
import { Tabs } from '../components/ui/Tabs';
import { Column, DataTable } from '../components/ui/DataTable';
import { Select } from '../components/ui/Field';
import { FareRuleModal } from '../components/finance/FareRuleModal';
import { RevenueAnalytics } from '../components/finance/RevenueAnalytics';
import { fareRules, payments as seedPayments, tripRevenue } from '../data/finance';
import { routes } from '../data/routes';
import { FareRule, Payment } from '../types/fin';
import { dateTime, lkr, num, pct, shortDate } from '../utils/format';

export function Finance() {
  const [tab, setTab] = useState('fares');
  const [range, setRange] = useState('Last 7 days');
  const [routeFilter, setRouteFilter] = useState('ALL');
  const [payments, setPayments] = useState<Payment[]>(seedPayments);
  const [fareModal, setFareModal] = useState<{open: boolean;rule: FareRule | null;}>({
    open: false,
    rule: null
  });

  const refund = (id: string) =>
  setPayments((prev) =>
  prev.map((p) => p.id === id ? { ...p, status: 'REFUNDED' as const } : p)
  );

  const grossRevenue = tripRevenue.reduce((s, r) => s + r.revenueLkr, 0);
  const totalPassengers = tripRevenue.reduce((s, r) => s + r.passengers, 0);
  const avgOccupancy =
  tripRevenue.reduce((s, r) => s + r.occupancyRate, 0) / tripRevenue.length;
  const lostTrips = tripRevenue.reduce((s, r) => s + r.cancellations + r.noShows, 0);

  const filteredFares = fareRules.filter(
    (f) => routeFilter === 'ALL' || f.routeId === routeFilter
  );

  const fareColumns: Column<FareRule>[] = [
  {
    key: 'route',
    header: 'Route',
    alwaysVisible: true,
    sortValue: (f) => f.routeNumber,
    render: (f) =>
    <span className="flex h-7 min-w-[28px] items-center justify-center rounded bg-slate-900 px-1.5 text-xs font-semibold tabular-nums text-white dark:bg-slate-700">
          {f.routeNumber}
        </span>

  },
  {
    key: 'segment',
    header: 'Halt segment',
    sortValue: (f) => f.fromHalt,
    render: (f) =>
    <div>
          <p className="text-slate-800 dark:text-slate-200">{f.fromHalt}</p>
          <p className="text-xs text-slate-500">→ {f.toHalt}</p>
        </div>

  },
  {
    key: 'distance',
    header: 'Distance',
    align: 'right',
    sortValue: (f) => f.distanceKm,
    render: (f) => <span className="tabular-nums">{f.distanceKm} km</span>
  },
  {
    key: 'base',
    header: 'Base fare',
    align: 'right',
    sortValue: (f) => f.baseFareLkr,
    render: (f) => <span className="tabular-nums">{lkr(f.baseFareLkr)}</span>
  },
  {
    key: 'perkm',
    header: 'Per-km rate',
    align: 'right',
    sortValue: (f) => f.perKmRateLkr,
    render: (f) => <span className="tabular-nums">{lkr(f.perKmRateLkr)}</span>
  },
  {
    key: 'ac',
    header: 'AC surcharge',
    align: 'right',
    render: (f) =>
    f.acSurcharge ?
    <span className="font-semibold tabular-nums text-slate-900 dark:text-slate-100">
            +{lkr(f.acSurchargeLkr)}
          </span> :

    <span className="text-xs text-slate-400">Not applied</span>

  },
  {
    key: 'total',
    header: 'Computed AC fare',
    align: 'right',
    sortValue: (f) =>
    f.baseFareLkr + f.perKmRateLkr * f.distanceKm + f.acSurchargeLkr,
    render: (f) =>
    <span className="font-semibold tabular-nums text-slate-900 dark:text-slate-100">
          {lkr(
        Math.round(
          f.baseFareLkr + f.perKmRateLkr * f.distanceKm + f.acSurchargeLkr
        )
      )}
        </span>

  },
  {
    key: 'effective',
    header: 'Effective',
    render: (f) =>
    <span className="text-xs tabular-nums text-slate-600 dark:text-slate-400">
          {shortDate(f.effectiveFrom)} → {f.effectiveTo ? shortDate(f.effectiveTo) : 'open'}
        </span>

  },
  {
    key: 'status',
    header: 'Status',
    render: (f) =>
    <StatusBadge label={f.isActive ? 'ACTIVE' : 'EXPIRED'} />

  },
  {
    key: 'edit',
    header: '',
    align: 'right',
    alwaysVisible: true,
    render: (f) =>
    <Button size="sm" onClick={() => setFareModal({ open: true, rule: f })}>
          Update
        </Button>

  }];


  const paymentColumns: Column<Payment>[] = [
  {
    key: 'txn',
    header: 'Txn ref',
    alwaysVisible: true,
    sortValue: (p) => p.txnRef,
    render: (p) =>
    <span className="font-mono text-xs font-semibold tabular-nums text-slate-900 dark:text-slate-100">
          {p.txnRef}
        </span>

  },
  {
    key: 'booking',
    header: 'Booking ref',
    sortValue: (p) => p.bookingRef,
    render: (p) =>
    <span className="font-mono text-xs tabular-nums text-slate-600 dark:text-slate-400">
          {p.bookingRef}
        </span>

  },
  {
    key: 'method',
    header: 'Method',
    sortValue: (p) => p.method,
    render: (p) =>
    <span className="rounded border border-slate-200 bg-slate-50 px-1.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
          {p.method.replace('_', ' ')}
        </span>

  },
  {
    key: 'amount',
    header: 'Amount',
    align: 'right',
    sortValue: (p) => p.amountLkr,
    render: (p) =>
    <span className="font-semibold tabular-nums text-slate-900 dark:text-slate-100">
          {lkr(p.amountLkr)}
        </span>

  },
  {
    key: 'status',
    header: 'Status',
    sortValue: (p) => p.status,
    render: (p) => <StatusBadge label={p.status} />
  },
  {
    key: 'paidAt',
    header: 'Paid at',
    align: 'right',
    sortValue: (p) => p.paidAt,
    render: (p) =>
    <span className="text-xs tabular-nums text-slate-500">{dateTime(p.paidAt)}</span>

  },
  {
    key: 'refund',
    header: '',
    align: 'right',
    alwaysVisible: true,
    render: (p) =>
    <Button
      size="sm"
      disabled={p.status !== 'SUCCESS'}
      onClick={() => refund(p.id)}>
      
          <RotateCcwIcon className="h-3.5 w-3.5" />
          Refund
        </Button>

  }];


  return (
    <div className="space-y-6">
      <PageHeader
        title="Fare Rules & Financial Intelligence"
        subtitle="fin.fare_rules pricing matrix, the payment ledger and trip profitability analytics."
        range={range}
        onRangeChange={setRange}
        actions={
        <>
            <Button>
              <FileSpreadsheetIcon className="h-4 w-4" />
              Export CSV
            </Button>
            <Button>
              <FileTextIcon className="h-4 w-4" />
              Export PDF
            </Button>
            <Button
            variant="primary"
            onClick={() => setFareModal({ open: true, rule: null })}>
            
              <PlusIcon className="h-4 w-4" />
              Add fare rule
            </Button>
          </>
        } />
      

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Gross ticket revenue"
          value={lkr(grossRevenue, true)}
          delta={{ value: '4.8%', positive: true, caption: 'vs previous period' }}
          icon={<TrendingUpIcon className="h-4 w-4" />} />
        
        <StatCard
          label="Passengers carried"
          value={num(totalPassengers)}
          hint={`Average fare ${lkr(Math.round(grossRevenue / totalPassengers))}`} />
        
        <StatCard
          label="Average occupancy"
          value={pct(avgOccupancy)}
          hint="Seat utilisation across all routes" />
        
        <StatCard
          label="Cancellations & no-shows"
          value={num(lostTrips)}
          hint="Revenue leakage under review"
          accent="amber" />
        
      </div>

      <Tabs
        items={[
        { id: 'fares', label: 'Fare matrix manager', count: fareRules.length },
        { id: 'ledger', label: 'Payment ledger', count: payments.length },
        { id: 'analytics', label: 'Revenue & profitability' }]
        }
        value={tab}
        onChange={setTab} />
      

      {tab === 'fares' &&
      <Panel bodyClassName="p-0">
          <DataTable
          rows={filteredFares}
          columns={fareColumns}
          rowKey={(f) => f.id}
          searchValue={(f) => `${f.routeNumber} ${f.fromHalt} ${f.toHalt}`}
          searchPlaceholder="Search route or halt segment…"
          pageSize={8}
          toolbarLeft={
          <Select
            aria-label="Route filter"
            value={routeFilter}
            onChange={(e) => setRouteFilter(e.target.value)}
            className="w-[220px]">
            
                <option value="ALL">All routes</option>
                {routes.map((r) =>
            <option key={r.id} value={r.id}>
                    {r.routeNumber} — {r.name}
                  </option>
            )}
              </Select>
          } />
        
        </Panel>
      }

      {tab === 'ledger' &&
      <Panel bodyClassName="p-0" title="Transaction & payment ledger">
          <DataTable
          rows={payments}
          columns={paymentColumns}
          rowKey={(p) => p.id}
          searchValue={(p) => `${p.txnRef} ${p.bookingRef} ${p.method} ${p.status}`}
          searchPlaceholder="Search transaction or booking ref…"
          pageSize={8} />
        
        </Panel>
      }

      {tab === 'analytics' &&
      <div className="space-y-4">
          <RevenueAnalytics />
          <Panel bodyClassName="p-0" title="Route profitability detail">
            <div className="rr-scroll overflow-x-auto">
              <table className="w-full min-w-[760px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900/60">
                    {[
                  'Route',
                  'Revenue',
                  'Passengers',
                  'Avg fare',
                  'Occupancy',
                  'Cancellations',
                  'No-shows'].
                  map((h) =>
                  <th
                    key={h}
                    className="whitespace-nowrap px-4 py-2.5 text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                    
                        {h}
                      </th>
                  )}
                  </tr>
                </thead>
                <tbody>
                  {tripRevenue.map((row) =>
                <tr
                  key={row.routeNumber}
                  className="border-b border-slate-100 last:border-0 dark:border-slate-800/70">
                  
                      <td className="px-4 py-3">
                        <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                          {row.routeNumber}
                        </p>
                        <p className="text-xs text-slate-500">{row.routeName}</p>
                      </td>
                      <td className="px-4 py-3 text-sm font-semibold tabular-nums text-slate-900 dark:text-slate-100">
                        {lkr(row.revenueLkr)}
                      </td>
                      <td className="px-4 py-3 text-sm tabular-nums text-slate-700 dark:text-slate-300">
                        {num(row.passengers)}
                      </td>
                      <td className="px-4 py-3 text-sm tabular-nums text-slate-700 dark:text-slate-300">
                        {lkr(row.avgFareLkr)}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <span className="h-1.5 w-20 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
                            <span
                          className="block h-full bg-blue-600"
                          style={{ width: `${row.occupancyRate}%` }} />
                        
                          </span>
                          <span className="text-sm tabular-nums text-slate-700 dark:text-slate-300">
                            {pct(row.occupancyRate)}
                          </span>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-sm tabular-nums text-slate-700 dark:text-slate-300">
                        {num(row.cancellations)}
                      </td>
                      <td className="px-4 py-3 text-sm tabular-nums text-slate-700 dark:text-slate-300">
                        {num(row.noShows)}
                      </td>
                    </tr>
                )}
                </tbody>
              </table>
            </div>
          </Panel>
        </div>
      }

      <FareRuleModal
        open={fareModal.open}
        rule={fareModal.rule}
        onClose={() => setFareModal({ open: false, rule: null })} />
      
    </div>);

}