import React, { useEffect, useState } from 'react';
import {
  ActivityIcon,
  BusFrontIcon,
  DownloadIcon,
  RadioTowerIcon,
  TriangleAlertIcon,
  UsersRoundIcon,
  WalletIcon,
  XIcon,
} from 'lucide-react';
import { PageHeader } from '../components/ui/PageHeader';
import { Panel } from '../components/ui/Panel';
import { StatCard } from '../components/ui/StatCard';
import { StatusBadge } from '../components/ui/StatusBadge';
import { Button } from '../components/ui/Button';
import { Column, DataTable } from '../components/ui/DataTable';
import { Modal } from '../components/ui/Modal';
import { Field, Select, TextArea } from '../components/ui/Field';
import { LiveFleetMap } from '../components/dashboard/LiveFleetMap';
import { Driver, LiveBus, Trip, Vehicle } from '../types';
import { dashboardApi, fleetApi, driversApi } from '../services/api';
import { lkr, num, pct, timeOnly } from '../utils/format';

export function Dashboard() {
  const [range, setRange] = useState('Today');
  const [dispatchOpen, setDispatchOpen] = useState(false);
  const [incidentVisible, setIncidentVisible] = useState(true);

  // Live API States
  const [summary, setSummary] = useState({
    activeBuses: 0,
    inServiceVehicles: 0,
    todayPassengerCount: 0,
    passengerCountDelta: '0%',
    grossRevenueLkr: 0,
    revenueDelta: '0%',
    outOfServiceCount: 0,
    delayedTripsCount: 0,
    expiringDocsCount: 0,
  });
  const [liveBuses, setLiveBuses] = useState<LiveBus[]>([]);
  const [activeTrips, setActiveTrips] = useState<Trip[]>([]);
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [drivers, setDrivers] = useState<Driver[]>([]);
  const [isDispatching, setIsDispatching] = useState(false);

  // Dispatch form state
  const [dispatchForm, setDispatchForm] = useState({
    tripId: 'TRP-20260825-0012',
    vehicleId: '',
    driverId: '',
    haltId: 'H-009',
    notificationChannel: 'SMS',
    note: 'Replacement dispatched from Kadawatha depot. Original vehicle towed for compressor repair.',
  });

  const loadData = async () => {
    try {
      const [sumRes, fleetRes, tripsRes, vehRes, dvrRes] = await Promise.all([
        dashboardApi.getSummaryStats(),
        dashboardApi.getLiveFleet(),
        dashboardApi.getActiveTrips(),
        fleetApi.getVehicles(),
        driversApi.getDrivers(),
      ]);

      setSummary(sumRes);
      setLiveBuses(fleetRes as unknown as LiveBus[]);
      setActiveTrips(tripsRes);
      setVehicles(vehRes);
      setDrivers(dvrRes);

      if (vehRes.length > 0 && !dispatchForm.vehicleId) {
        setDispatchForm((prev) => ({ ...prev, vehicleId: vehRes[0].id }));
      }
      if (dvrRes.length > 0 && !dispatchForm.driverId) {
        setDispatchForm((prev) => ({ ...prev, driverId: dvrRes[0].id }));
      }
    } catch (err) {
      console.error('Error fetching dashboard data:', err);
    }
  };

  useEffect(() => {
    loadData();
    const interval = setInterval(loadData, 15000);
    return () => clearInterval(interval);
  }, []);

  const handleDispatch = async () => {
    setIsDispatching(true);
    try {
      await dashboardApi.dispatchReplacementBus(dispatchForm);
      setDispatchOpen(false);
      setIncidentVisible(false);
      loadData();
    } catch (err) {
      console.error('Failed to dispatch replacement bus:', err);
    } finally {
      setIsDispatching(false);
    }
  };

  const columns: Column<Trip>[] = [
    {
      key: 'tripRef',
      header: 'Trip ID',
      alwaysVisible: true,
      sortValue: (t) => t.tripRef,
      render: (t) => (
        <span className="font-mono text-xs font-semibold tabular-nums text-slate-900 dark:text-slate-100">
          {t.tripRef}
        </span>
      ),
    },
    {
      key: 'route',
      header: 'Route',
      sortValue: (t) => t.routeNumber,
      render: (t) => (
        <div className="min-w-0">
          <p className="font-semibold text-slate-900 dark:text-slate-100">
            {t.routeNumber}
          </p>
          <p className="truncate text-xs text-slate-500 dark:text-slate-400">
            {t.routeName}
          </p>
        </div>
      ),
    },
    {
      key: 'vehicle',
      header: 'Vehicle',
      sortValue: (t) => t.registrationNo,
      render: (t) => <span className="tabular-nums">{t.registrationNo}</span>,
    },
    {
      key: 'driver',
      header: 'Driver',
      sortValue: (t) => t.driverName,
      render: (t) => t.driverName,
    },
    {
      key: 'status',
      header: 'Status',
      sortValue: (t) => t.status,
      render: (t) => (
        <div className="flex items-center gap-2">
          <StatusBadge label={t.status} />
          {t.delayMinutes ? (
            <span className="text-xs font-semibold tabular-nums text-red-600 dark:text-red-400">
              +{t.delayMinutes}m
            </span>
          ) : null}
        </div>
      ),
    },
    {
      key: 'departed',
      header: 'Departed',
      align: 'right',
      sortValue: (t) => t.departedAt ?? '',
      render: (t) => (
        <span className="tabular-nums text-slate-600 dark:text-slate-400">
          {t.departedAt ? timeOnly(t.departedAt) : `sch. ${t.scheduledDeparture}`}
        </span>
      ),
    },
    {
      key: 'occupancy',
      header: 'Occupancy',
      align: 'right',
      sortValue: (t) => t.occupancy / (t.capacity || 1),
      render: (t) => {
        const ratio = t.occupancy / (t.capacity || 1);
        return (
          <div className="flex items-center justify-end gap-2">
            <span className="tabular-nums text-slate-700 dark:text-slate-300">
              {t.occupancy}/{t.capacity}
            </span>
            <span className="h-1.5 w-16 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
              <span
                className={
                  ratio > 0.9
                    ? 'block h-full bg-red-500'
                    : ratio > 0.7
                    ? 'block h-full bg-amber-500'
                    : 'block h-full bg-blue-600'
                }
                style={{ width: `${Math.min(100, Math.round(ratio * 100))}%` }}
              />
            </span>
          </div>
        );
      },
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Executive Dashboard & Live Operations"
        subtitle="Network-wide command view across all active routes, vehicles and drivers. Telemetry refreshed every 15 seconds."
        range={range}
        onRangeChange={setRange}
        actions={
          <>
            <Button onClick={() => window.print()}>
              <DownloadIcon className="h-4 w-4" />
              Export shift report
            </Button>
            <Button variant="primary" onClick={() => setDispatchOpen(true)}>
              <RadioTowerIcon className="h-4 w-4" />
              Dispatch bus
            </Button>
          </>
        }
      />

      {incidentVisible && (
        <div className="flex flex-col gap-3 rounded-lg border border-[#FCA5A5] bg-[#FEE2E2] p-4 dark:border-red-500/30 dark:bg-red-500/10 sm:flex-row sm:items-center">
          <TriangleAlertIcon className="h-5 w-5 shrink-0 text-[#B91C1C] dark:text-red-400" />
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold text-[#B91C1C] dark:text-red-300">
              Emergency breakdown — WP NH-1180 stranded at Kiribathgoda Bus Stand
            </p>
            <p className="mt-0.5 text-xs text-[#B91C1C]/80 dark:text-red-300/80">
              Route 154 · AC compressor failure reported 09:41 · 46 passengers awaiting
              transfer · Driver Sunil Wickramasinghe on site.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="danger" onClick={() => setDispatchOpen(true)}>
              Dispatch replacement bus
            </Button>
            <button
              type="button"
              aria-label="Dismiss incident banner"
              onClick={() => setIncidentVisible(false)}
              className="rounded p-1.5 text-[#B91C1C] transition-colors duration-150 ease-out hover:bg-[#FECACA] dark:text-red-300 dark:hover:bg-red-500/20">
              <XIcon className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Active buses on route"
          value={num(summary.activeBuses)}
          hint={`of ${summary.inServiceVehicles || vehicles.length} in service`}
          live
          icon={<BusFrontIcon className="h-4 w-4" />}
        />

        <StatCard
          label="Today's passenger count"
          value={num(summary.todayPassengerCount)}
          delta={{ value: summary.passengerCountDelta || '6.4%', positive: true, caption: 'vs yesterday' }}
          icon={<UsersRoundIcon className="h-4 w-4" />}
        />

        <StatCard
          label="Gross ticket revenue"
          value={lkr(summary.grossRevenueLkr, true)}
          delta={{ value: summary.revenueDelta || '3.1%', positive: true, caption: 'vs yesterday' }}
          icon={<WalletIcon className="h-4 w-4" />}
        />

        <StatCard
          label="Urgent compliance & breakdowns"
          value={num(summary.outOfServiceCount + summary.delayedTripsCount + summary.expiringDocsCount)}
          hint={`${summary.outOfServiceCount} vehicles down · ${summary.delayedTripsCount} trips delayed · ${summary.expiringDocsCount} docs expiring`}
          accent="red"
          icon={<TriangleAlertIcon className="h-4 w-4" />}
        />
      </div>

      <div className="grid gap-4 xl:grid-cols-3">
        <Panel
          className="xl:col-span-2"
          title="Live fleet map"
          description="Active vehicles, plotted route path and halt-by-halt progress. Select a pin for vehicle telemetry."
          actions={<StatusBadge label="LIVE" tone="success" />}>
          <LiveFleetMap buses={liveBuses} />
        </Panel>

        <Panel
          title="Vehicle telemetry feed"
          description="Occupancy and speed per active vehicle."
          bodyClassName="p-0">
          <ul className="rr-scroll max-h-[476px] divide-y divide-slate-100 overflow-y-auto dark:divide-slate-800">
            {liveBuses.map((bus) => {
              const ratio = bus.occupancy / (bus.capacity || 1);
              return (
                <li key={bus.id} className="px-4 py-3 sm:px-5">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-sm font-semibold tabular-nums text-slate-900 dark:text-slate-100">
                        {bus.registrationNo}
                        <span className="ml-2 rounded bg-slate-100 px-1.5 py-0.5 text-[11px] font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                          {bus.routeNumber}
                        </span>
                      </p>
                      <p className="mt-0.5 truncate text-xs text-slate-500 dark:text-slate-400">
                        {bus.driverName} · halt {bus.currentHaltIndex}/{bus.totalHalts} ·{' '}
                        {bus.currentHaltName}
                      </p>
                    </div>
                    <StatusBadge label={bus.status} />
                  </div>
                  <div className="mt-2 flex items-center gap-3">
                    <span className="inline-flex items-center gap-1 text-xs font-semibold tabular-nums text-slate-600 dark:text-slate-300">
                      <ActivityIcon className="h-3.5 w-3.5 text-slate-400" />
                      {bus.speedKmh} km/h
                    </span>
                    <span className="flex-1">
                      <span className="block h-1.5 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
                        <span
                          className={
                            ratio > 0.9
                              ? 'block h-full bg-red-500'
                              : ratio > 0.7
                              ? 'block h-full bg-amber-500'
                              : 'block h-full bg-blue-600'
                          }
                          style={{ width: `${Math.min(100, Math.round(ratio * 100))}%` }}
                        />
                      </span>
                    </span>
                    <span className="w-14 text-right text-xs font-semibold tabular-nums text-slate-600 dark:text-slate-300">
                      {pct(ratio * 100, 0)}
                    </span>
                  </div>
                </li>
              );
            })}
          </ul>
        </Panel>
      </div>

      <Panel
        title="Active trips live monitor"
        description={`${activeTrips.length} trips currently scheduled, boarding or under way.`}
        bodyClassName="p-0">
        <DataTable
          rows={activeTrips}
          columns={columns}
          rowKey={(t) => t.id}
          searchValue={(t) =>
            `${t.tripRef} ${t.routeNumber} ${t.routeName} ${t.registrationNo} ${t.driverName} ${t.status}`
          }
          searchPlaceholder="Search trips, routes, vehicles…"
          pageSize={6}
        />
      </Panel>

      <Modal
        open={dispatchOpen}
        onClose={() => setDispatchOpen(false)}
        title="Dispatch replacement bus"
        description="Assign a standby vehicle and driver to recover the affected trip."
        footer={
          <>
            <Button onClick={() => setDispatchOpen(false)}>Cancel</Button>
            <Button variant="primary" onClick={handleDispatch} disabled={isDispatching}>
              {isDispatching ? 'Dispatching…' : 'Confirm dispatch'}
            </Button>
          </>
        }>
        <div className="space-y-4">
          <div className="rounded border border-[#FDE68A] bg-[#FEF3C7] px-3 py-2.5 text-xs text-[#B45309] dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-300">
            Affected trip <span className="font-semibold">TRP-20260825-0012</span> · Route
            154 · 46 passengers · stranded 00:26
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Replacement vehicle" htmlFor="dispatch-vehicle">
              <Select
                id="dispatch-vehicle"
                value={dispatchForm.vehicleId}
                onChange={(e) => setDispatchForm({ ...dispatchForm, vehicleId: e.target.value })}>
                {vehicles
                  .filter((v) => v.status === 'IN_SERVICE')
                  .map((v) => (
                    <option key={v.id} value={v.id}>
                      {v.registrationNo} · {v.seatingCapacity} seats
                      {v.isAc ? ' · AC' : ''}
                    </option>
                  ))}
              </Select>
            </Field>
            <Field label="Relief driver" htmlFor="dispatch-driver">
              <Select
                id="dispatch-driver"
                value={dispatchForm.driverId}
                onChange={(e) => setDispatchForm({ ...dispatchForm, driverId: e.target.value })}>
                {drivers
                  .filter((d) => d.status === 'ACTIVE')
                  .map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.fullName} · Class {d.licenseClass}
                    </option>
                  ))}
              </Select>
            </Field>
            <Field label="Pickup halt" htmlFor="dispatch-halt">
              <Select
                id="dispatch-halt"
                value={dispatchForm.haltId}
                onChange={(e) => setDispatchForm({ ...dispatchForm, haltId: e.target.value })}>
                <option value="H-009">Kiribathgoda Bus Stand</option>
                <option value="H-010">Peliyagoda Flyover</option>
                <option value="H-008">Kadawatha Interchange</option>
              </Select>
            </Field>
            <Field label="Passenger notification" htmlFor="dispatch-channel">
              <Select
                id="dispatch-channel"
                value={dispatchForm.notificationChannel}
                onChange={(e) => setDispatchForm({ ...dispatchForm, notificationChannel: e.target.value })}>
                <option value="SMS">SMS to ticket holders</option>
                <option value="PUSH">App push notification</option>
                <option value="WHATSAPP">WhatsApp broadcast</option>
              </Select>
            </Field>
          </div>
          <Field label="Dispatch note" htmlFor="dispatch-note">
            <TextArea
              id="dispatch-note"
              value={dispatchForm.note}
              onChange={(e) => setDispatchForm({ ...dispatchForm, note: e.target.value })}
            />
          </Field>
        </div>
      </Modal>
    </div>
  );
}