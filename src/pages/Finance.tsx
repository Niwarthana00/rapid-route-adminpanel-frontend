import React, { useEffect, useState } from 'react';
import {
  FileSpreadsheetIcon,
  PlusIcon,
  RotateCcwIcon,
  TrendingUpIcon,
} from 'lucide-react';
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
import { Halt, TransitRoute } from '../types/core';
import { FareRule, Payment, TripRevenueFact, RevenueTrendPoint } from '../types/fin';
import { financeApi, routesApi } from '../services/api';
import { dateTime, lkr, num, pct, shortDate } from '../utils/format';

export function Finance() {
  const [tab, setTab] = useState('fares');
  const [range, setRange] = useState('Last 7 days');
  const [routeFilter, setRouteFilter] = useState('ALL');
  const [fareRules, setFareRules] = useState<FareRule[]>([]);
  const [payments, setPayments] = useState<Payment[]>([]);
  const [tripRevenue, setTripRevenue] = useState<TripRevenueFact[]>([]);
  const [routes, setRoutes] = useState<TransitRoute[]>([]);
  const [halts, setHalts] = useState<Halt[]>([]);
  const [revenueTrends, setRevenueTrends] = useState<RevenueTrendPoint[]>([]);
  const [fareModal, setFareModal] = useState<{ open: boolean; rule: FareRule | null }>({
    open: false,
    rule: null,
  });

  const loadFinanceData = async () => {
    try {
      const [fRules, pList, revFacts, rList, hList, rTrends] = await Promise.all([
        financeApi.getFareRules(),
        financeApi.getPayments(),
        financeApi.getRevenueFacts(),
        routesApi.getRoutes(),
        routesApi.getHalts(),
        financeApi.getRevenueTrends(7),
      ]);
      setFareRules(fRules);
      setPayments(pList);
      setTripRevenue(revFacts);
      setRoutes(rList);
      setHalts(hList);
      setRevenueTrends(rTrends);
    } catch (err) {
      console.error('Error loading finance data:', err);
    }
  };

  useEffect(() => {
    loadFinanceData();
  }, []);

  const handleSaveFareRule = async (rule: Partial<FareRule>) => {
    try {
      if (fareModal.rule) {
        await financeApi.updateFareRule(fareModal.rule.id, rule);
      } else {
        await financeApi.createFareRule(rule);
      }
      setFareModal({ open: false, rule: null });
      loadFinanceData();
    } catch (err) {
      console.error('Failed to save fare rule:', err);
    }
  };

  const handleRefundPayment = (id: string) => {
    setPayments((prev) =>
      prev.map((p) => (p.id === id ? { ...p, status: 'REFUNDED' as const } : p))
    );
  };

  const grossRevenue = tripRevenue.reduce((s, r) => s + (r.revenueLkr || 0), 0);
  const totalPassengers = tripRevenue.reduce((s, r) => s + (r.passengers || 0), 0);
  const avgOccupancy =
    tripRevenue.length > 0
      ? tripRevenue.reduce((s, r) => s + (r.occupancyRate || 0), 0) / tripRevenue.length
      : 0;
  const lostTrips = tripRevenue.reduce((s, r) => s + (r.cancellations || 0) + (r.noShows || 0), 0);

  const filteredFares = fareRules.filter(
    (f) => routeFilter === 'ALL' || f.routeId === routeFilter
  );

  const fareColumns: Column<FareRule>[] = [
    {
      key: 'route',
      header: 'Route',
      alwaysVisible: true,
      sortValue: (f) => f.routeNumber,
      render: (f) => (
        <span className="flex h-7 min-w-[28px] items-center justify-center rounded bg-slate-900 px-1.5 text-xs font-semibold tabular-nums text-white dark:bg-slate-700">
          {f.routeNumber}
        </span>
      ),
    },
    {
      key: 'segment',
      header: 'Halt segment',
      sortValue: (f) => f.fromHalt,
      render: (f) => (
        <div>
          <p className="text-slate-800 dark:text-slate-200">{f.fromHalt}</p>
          <p className="text-xs text-slate-500">→ {f.toHalt}</p>
        </div>
      ),
    },
    {
      key: 'distance',
      header: 'Distance',
      align: 'right',
      sortValue: (f) => f.distanceKm,
      render: (f) => <span className="tabular-nums">{f.distanceKm} km</span>,
    },
    {
      key: 'base',
      header: 'Base fare',
      align: 'right',
      sortValue: (f) => f.baseFareLkr,
      render: (f) => <span className="tabular-nums">{lkr(f.baseFareLkr)}</span>,
    },
    {
      key: 'perkm',
      header: 'Per-km rate',
      align: 'right',
      sortValue: (f) => f.perKmRateLkr,
      render: (f) => <span className="tabular-nums">{lkr(f.perKmRateLkr)}</span>,
    },
    {
      key: 'ac',
      header: 'AC surcharge',
      align: 'right',
      render: (f) =>
        f.acSurcharge ? (
          <span className="font-semibold tabular-nums text-slate-900 dark:text-slate-100">
            +{lkr(f.acSurchargeLkr)}
          </span>
        ) : (
          <span className="text-xs text-slate-400">None</span>
        ),
    },
    {
      key: 'valid',
      header: 'Effective range',
      sortValue: (f) => f.effectiveFrom,
      render: (f) => (
        <span className="text-xs tabular-nums text-slate-500">
          {shortDate(f.effectiveFrom)} – {f.effectiveTo ? shortDate(f.effectiveTo) : 'Indefinite'}
        </span>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      sortValue: (f) => (f.isActive ? 1 : 0),
      render: (f) => (
        <StatusBadge
          label={f.isActive ? 'ACTIVE' : 'INACTIVE'}
          tone={f.isActive ? 'success' : 'neutral'}
        />
      ),
    },
    {
      key: 'actions',
      header: '',
      align: 'right',
      render: (f) => (
        <Button size="sm" onClick={() => setFareModal({ open: true, rule: f })}>
          Edit rule
        </Button>
      ),
    },
  ];

  const paymentColumns: Column<Payment>[] = [
    {
      key: 'txn',
      header: 'Txn reference',
      alwaysVisible: true,
      sortValue: (p) => p.txnRef,
      render: (p) => (
        <span className="font-mono text-xs font-semibold tabular-nums text-slate-900 dark:text-slate-100">
          {p.txnRef}
        </span>
      ),
    },
    {
      key: 'booking',
      header: 'Booking ref',
      sortValue: (p) => p.bookingRef,
      render: (p) => <span className="font-mono text-xs tabular-nums">{p.bookingRef}</span>,
    },
    {
      key: 'method',
      header: 'Payment method',
      sortValue: (p) => p.method,
      render: (p) => (
        <span className="rounded bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300">
          {p.method?.replace('_', ' ')}
        </span>
      ),
    },
    {
      key: 'amount',
      header: 'Amount (LKR)',
      align: 'right',
      sortValue: (p) => p.amountLkr,
      render: (p) => (
        <span className="font-semibold tabular-nums text-slate-900 dark:text-slate-100">
          {lkr(p.amountLkr)}
        </span>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      sortValue: (p) => p.status,
      render: (p) => <StatusBadge label={p.status} />,
    },
    {
      key: 'paidAt',
      header: 'Paid at',
      sortValue: (p) => p.paidAt,
      render: (p) => (
        <span className="text-xs tabular-nums text-slate-500">
          {dateTime(p.paidAt)}
        </span>
      ),
    },
    {
      key: 'actions',
      header: '',
      align: 'right',
      render: (p) =>
        p.status === 'SUCCESS' ? (
          <Button size="sm" variant="ghost" onClick={() => handleRefundPayment(p.id)}>
            <RotateCcwIcon className="h-3.5 w-3.5 text-slate-500" />
            Refund
          </Button>
        ) : null,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Fare Rules, Tariffs & Revenue Analytics"
        subtitle="National transit fare stages, per-kilometer tariffs, AC surcharge rules, payment transaction gateway logs and route profitability."
        range={range}
        onRangeChange={setRange}
        actions={
          <>
            <Button onClick={() => window.print()}>
              <FileSpreadsheetIcon className="h-4 w-4" />
              Export P&L statement
            </Button>
            <Button
              variant="primary"
              onClick={() => setFareModal({ open: true, rule: null })}>
              <PlusIcon className="h-4 w-4" />
              Add fare rule
            </Button>
          </>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Total network revenue"
          value={lkr(grossRevenue, true)}
          delta={{ value: '4.8%', positive: true, caption: 'vs prior 7 days' }}
          icon={<TrendingUpIcon className="h-4 w-4" />}
        />
        <StatCard
          label="Total paying passengers"
          value={num(totalPassengers)}
          delta={{ value: '2.1%', positive: true, caption: 'vs prior 7 days' }}
          icon={<TrendingUpIcon className="h-4 w-4" />}
        />
        <StatCard
          label="Average load factor"
          value={pct(avgOccupancy, 0)}
          hint="Across all active route corridors"
          icon={<TrendingUpIcon className="h-4 w-4" />}
        />
        <StatCard
          label="Lost revenue (Cancels / No-shows)"
          value={num(lostTrips)}
          hint="Total passenger tickets cancelled"
          accent="amber"
          icon={<RotateCcwIcon className="h-4 w-4" />}
        />
      </div>

      <Panel bodyClassName="p-0">
        <div className="border-b border-slate-200 px-4 py-3 dark:border-slate-800">
          <Tabs
            active={tab}
            onChange={setTab}
            tabs={[
              { id: 'fares', label: 'Fare Stages & Distance Matrix', count: fareRules.length },
              { id: 'analytics', label: 'Route Profitability & Analytics' },
              { id: 'payments', label: 'Payment Gateway Logs', count: payments.length },
            ]}
          />
        </div>

        {tab === 'fares' ? (
          <div>
            <div className="flex items-center gap-3 border-b border-slate-100 px-4 py-3 dark:border-slate-800">
              <span className="text-xs font-semibold text-slate-500">Filter by route:</span>
              <Select
                className="w-48"
                value={routeFilter}
                onChange={(e) => setRouteFilter(e.target.value)}>
                <option value="ALL">All routes</option>
                {routes.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.routeNumber} — {r.name}
                  </option>
                ))}
              </Select>
            </div>
            <DataTable
              rows={filteredFares}
              columns={fareColumns}
              rowKey={(f) => f.id}
              searchValue={(f) => `${f.routeNumber} ${f.fromHalt} ${f.toHalt}`}
              searchPlaceholder="Search fare stages…"
              pageSize={10}
            />
          </div>
        ) : tab === 'analytics' ? (
          <RevenueAnalytics tripRevenue={tripRevenue} trends={revenueTrends} />
        ) : (
          <DataTable
            rows={payments}
            columns={paymentColumns}
            rowKey={(p) => p.id}
            searchValue={(p) => `${p.txnRef} ${p.bookingRef} ${p.method} ${p.status}`}
            searchPlaceholder="Search payment transactions…"
            pageSize={10}
          />
        )}
      </Panel>

      <FareRuleModal
        open={fareModal.open}
        onClose={() => setFareModal({ open: false, rule: null })}
        initial={fareModal.rule}
        routes={routes}
        halts={halts}
        onSave={handleSaveFareRule}
      />
    </div>
  );
}