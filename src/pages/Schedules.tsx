import React, { useEffect, useState } from 'react';
import { ClockAlertIcon, PlusIcon } from 'lucide-react';
import { PageHeader } from '../components/ui/PageHeader';
import { Panel } from '../components/ui/Panel';
import { StatusBadge } from '../components/ui/StatusBadge';
import { Button } from '../components/ui/Button';
import { Switch } from '../components/ui/Switch';
import { Tabs } from '../components/ui/Tabs';
import { Column, DataTable } from '../components/ui/DataTable';
import { TextInput } from '../components/ui/Field';
import { ScheduleFormModal } from '../components/schedules/ScheduleFormModal';
import { DelayReasonModal } from '../components/schedules/DelayReasonModal';
import { HaltLogInspector } from '../components/schedules/HaltLogInspector';
import { Driver, TransitRoute, Vehicle } from '../types/core';
import { DayOfWeek, Schedule, Trip } from '../types/biz';
import { schedulesApi, routesApi, fleetApi, driversApi } from '../services/api';
import { shortDate, timeOnly } from '../utils/format';
import { cn } from '../utils/cn';

const DAYS: DayOfWeek[] = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'];

function DayBadges({ days }: { days: DayOfWeek[] }) {
  return (
    <div className="flex gap-0.5">
      {DAYS.map((day) => {
        const on = days?.includes(day);
        return (
          <span
            key={day}
            title={day}
            className={cn(
              'flex h-6 w-6 items-center justify-center rounded text-[10px] font-semibold',
              on
                ? 'bg-blue-600 text-white'
                : 'bg-slate-100 text-slate-400 dark:bg-slate-800 dark:text-slate-600'
            )}>
            {day[0]}
          </span>
        );
      })}
    </div>
  );
}

export function Schedules() {
  const [tab, setTab] = useState('timetable');
  const [formOpen, setFormOpen] = useState(false);
  const [serviceDate, setServiceDate] = useState(new Date().toISOString().split('T')[0]);
  const [schedules, setSchedules] = useState<Schedule[]>([]);
  const [trips, setTrips] = useState<Trip[]>([]);
  const [routes, setRoutes] = useState<TransitRoute[]>([]);
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [drivers, setDrivers] = useState<Driver[]>([]);
  const [delayTrip, setDelayTrip] = useState<Trip | null>(null);
  const [activeMap, setActiveMap] = useState<Record<string, boolean>>({});
  const [inspectTrip, setInspectTrip] = useState<Trip | null>(null);

  const loadSchedulesData = async () => {
    try {
      const [schList, trList, rList, vList, dList] = await Promise.all([
        schedulesApi.getSchedules(),
        schedulesApi.getTrips(),
        routesApi.getRoutes(),
        fleetApi.getVehicles(),
        driversApi.getDrivers(),
      ]);
      setSchedules(schList);
      setTrips(trList);
      setRoutes(rList);
      setVehicles(vList);
      setDrivers(dList);
      setActiveMap(Object.fromEntries(schList.map((s) => [s.id, s.isActive])));
    } catch (err) {
      console.error('Error loading schedules data:', err);
    }
  };

  useEffect(() => {
    loadSchedulesData();
  }, []);

  const handleSaveSchedule = async (schedule: Partial<Schedule>) => {
    try {
      await schedulesApi.createSchedule(schedule);
      setFormOpen(false);
      loadSchedulesData();
    } catch (err) {
      console.error('Failed to create schedule:', err);
    }
  };

  const handleSaveDelay = async (tripId: string, minutes: number, reason: string) => {
    try {
      await schedulesApi.updateTripStatus(tripId, 'DELAYED', minutes, reason);
      setTrips((prev) =>
        prev.map((t) =>
          t.id === tripId
            ? {
                ...t,
                status: 'DELAYED' as const,
                delayMinutes: minutes,
                delayReason: reason,
              }
            : t
        )
      );
      setDelayTrip(null);
    } catch (err) {
      console.error('Failed to update trip delay:', err);
    }
  };

  const toggleScheduleActive = async (id: string, active: boolean) => {
    setActiveMap((prev) => ({ ...prev, [id]: active }));
    try {
      await schedulesApi.updateSchedule(id, { isActive: active });
    } catch (err) {
      console.error('Failed to toggle schedule active state:', err);
    }
  };

  const scheduleColumns: Column<Schedule>[] = [
    {
      key: 'route',
      header: 'Route',
      alwaysVisible: true,
      sortValue: (s) => s.routeNumber,
      render: (s) => (
        <div className="flex items-center gap-2.5">
          <span className="flex h-7 min-w-[28px] items-center justify-center rounded bg-slate-900 px-1.5 text-xs font-semibold tabular-nums text-white dark:bg-slate-700">
            {s.routeNumber}
          </span>
          <span className="min-w-0">
            <span className="block truncate text-sm font-medium text-slate-800 dark:text-slate-200">
              {s.routeName}
            </span>
            <span className="block text-xs text-slate-500">{s.id}</span>
          </span>
        </div>
      ),
    },
    {
      key: 'vehicle',
      header: 'Vehicle',
      sortValue: (s) => s.registrationNo,
      render: (s) => <span className="tabular-nums">{s.registrationNo}</span>,
    },
    { key: 'driver', header: 'Driver', sortValue: (s) => s.driverName, render: (s) => s.driverName },
    {
      key: 'departure',
      header: 'Departure',
      align: 'right',
      sortValue: (s) => s.departureTime,
      render: (s) => <span className="font-semibold tabular-nums">{s.departureTime}</span>,
    },
    {
      key: 'arrival',
      header: 'Arrival',
      align: 'right',
      sortValue: (s) => s.arrivalTime,
      render: (s) => <span className="tabular-nums text-slate-600 dark:text-slate-400">{s.arrivalTime}</span>,
    },
    {
      key: 'days',
      header: 'Operating days',
      render: (s) => <DayBadges days={s.daysOfWeek} />,
    },
    {
      key: 'validity',
      header: 'Effective range',
      sortValue: (s) => s.validFrom,
      render: (s) => (
        <span className="text-xs tabular-nums text-slate-500">
          {shortDate(s.validFrom)} – {shortDate(s.validTo)}
        </span>
      ),
    },
    {
      key: 'active',
      header: 'Active',
      align: 'center',
      render: (s) => (
        <Switch
          checked={activeMap[s.id] ?? s.isActive}
          onChange={(checked) => toggleScheduleActive(s.id, checked)}
          aria-label={`Toggle schedule ${s.id}`}
        />
      ),
    },
  ];

  const tripColumns: Column<Trip>[] = [
    {
      key: 'ref',
      header: 'Trip Ref',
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
          <p className="font-semibold text-slate-900 dark:text-slate-100">{t.routeNumber}</p>
          <p className="truncate text-xs text-slate-500 dark:text-slate-400">{t.routeName}</p>
        </div>
      ),
    },
    {
      key: 'vehicle',
      header: 'Bus',
      sortValue: (t) => t.registrationNo,
      render: (t) => <span className="tabular-nums">{t.registrationNo}</span>,
    },
    { key: 'driver', header: 'Driver', sortValue: (t) => t.driverName, render: (t) => t.driverName },
    {
      key: 'scheduled',
      header: 'Scheduled',
      align: 'right',
      sortValue: (t) => t.scheduledDeparture,
      render: (t) => <span className="tabular-nums">{t.scheduledDeparture}</span>,
    },
    {
      key: 'actual',
      header: 'Actual departed',
      align: 'right',
      sortValue: (t) => t.departedAt ?? '',
      render: (t) => (
        <span className="tabular-nums text-slate-600 dark:text-slate-400">
          {t.departedAt ? timeOnly(t.departedAt) : '—'}
        </span>
      ),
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
      key: 'occupancy',
      header: 'Occupancy',
      align: 'right',
      sortValue: (t) => t.occupancy / (t.capacity || 1),
      render: (t) => (
        <span className="tabular-nums text-slate-700 dark:text-slate-300">
          {t.occupancy} / {t.capacity}
        </span>
      ),
    },
    {
      key: 'actions',
      header: '',
      align: 'right',
      render: (t) => (
        <div className="flex items-center justify-end gap-1.5">
          <Button size="sm" onClick={() => setInspectTrip(t)}>
            Halt logs
          </Button>
          <Button
            size="sm"
            variant="ghost"
            onClick={() => setDelayTrip(t)}
            title="Log delay reason">
            <ClockAlertIcon className="h-4 w-4 text-slate-500" />
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Timetable Dispatcher & Live Trips Ledger"
        subtitle="Weekly recurring schedule master, automated trip generation, status dispatching and actual departure audits."
        actions={
          <Button variant="primary" onClick={() => setFormOpen(true)}>
            <PlusIcon className="h-4 w-4" />
            Create schedule
          </Button>
        }
      />

      <Panel bodyClassName="p-0">
        <div className="border-b border-slate-200 px-4 py-3 dark:border-slate-800">
          <Tabs
            active={tab}
            onChange={setTab}
            tabs={[
              { id: 'timetable', label: 'Recurring Master Timetable', count: schedules.length },
              { id: 'trips', label: 'Generated Trips Dispatcher', count: trips.length },
            ]}
          />
        </div>

        {tab === 'timetable' ? (
          <DataTable
            rows={schedules}
            columns={scheduleColumns}
            rowKey={(s) => s.id}
            searchValue={(s) =>
              `${s.routeNumber} ${s.routeName} ${s.registrationNo} ${s.driverName} ${s.departureTime}`
            }
            searchPlaceholder="Search master timetable by route, vehicle, driver…"
            pageSize={10}
          />
        ) : (
          <div>
            <div className="flex items-center gap-3 border-b border-slate-100 px-4 py-3 dark:border-slate-800">
              <span className="text-xs font-semibold text-slate-500">Service date filter:</span>
              <TextInput
                type="date"
                value={serviceDate}
                onChange={(e) => setServiceDate(e.target.value)}
                className="w-44"
              />
            </div>
            <DataTable
              rows={trips}
              columns={tripColumns}
              rowKey={(t) => t.id}
              searchValue={(t) =>
                `${t.tripRef} ${t.routeNumber} ${t.routeName} ${t.registrationNo} ${t.driverName} ${t.status}`
              }
              searchPlaceholder="Search daily generated trips…"
              pageSize={10}
            />
          </div>
        )}
      </Panel>

      <ScheduleFormModal
        open={formOpen}
        onClose={() => setFormOpen(false)}
        routes={routes}
        vehicles={vehicles}
        drivers={drivers}
        onSave={handleSaveSchedule}
      />

      <DelayReasonModal
        trip={delayTrip}
        onClose={() => setDelayTrip(null)}
        onSave={handleSaveDelay}
      />

      <HaltLogInspector
        trip={inspectTrip}
        onClose={() => setInspectTrip(null)}
      />
    </div>
  );
}