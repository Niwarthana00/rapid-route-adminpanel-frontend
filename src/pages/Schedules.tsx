import React, { useState } from 'react';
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
import { schedules, trips as seedTrips } from '../data/schedules';
import { DayOfWeek, Schedule, Trip } from '../types/biz';
import { shortDate, timeOnly } from '../utils/format';
import { cn } from '../utils/cn';

const DAYS: DayOfWeek[] = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'];

function DayBadges({ days }: {days: DayOfWeek[];}) {
  return (
    <div className="flex gap-0.5">
      {DAYS.map((day) => {
        const on = days.includes(day);
        return (
          <span
            key={day}
            title={day}
            className={cn(
              'flex h-6 w-6 items-center justify-center rounded text-[10px] font-semibold',
              on ?
              'bg-blue-600 text-white' :
              'bg-slate-100 text-slate-400 dark:bg-slate-800 dark:text-slate-600'
            )}>
            
            {day[0]}
          </span>);

      })}
    </div>);

}

export function Schedules() {
  const [tab, setTab] = useState('timetable');
  const [formOpen, setFormOpen] = useState(false);
  const [serviceDate, setServiceDate] = useState('2026-08-25');
  const [trips, setTrips] = useState<Trip[]>(seedTrips);
  const [delayTrip, setDelayTrip] = useState<Trip | null>(null);
  const [activeMap, setActiveMap] = useState<Record<string, boolean>>(
    Object.fromEntries(schedules.map((s) => [s.id, s.isActive]))
  );

  const saveDelay = (tripId: string, minutes: number, reason: string) =>
  setTrips((prev) =>
  prev.map((t) =>
  t.id === tripId ?
  {
    ...t,
    status: 'DELAYED' as const,
    delayMinutes: minutes,
    delayReason: reason
  } :
  t
  )
  );

  const scheduleColumns: Column<Schedule>[] = [
  {
    key: 'route',
    header: 'Route',
    alwaysVisible: true,
    sortValue: (s) => s.routeNumber,
    render: (s) =>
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

  },
  {
    key: 'vehicle',
    header: 'Vehicle',
    sortValue: (s) => s.registrationNo,
    render: (s) => <span className="tabular-nums">{s.registrationNo}</span>
  },
  { key: 'driver', header: 'Driver', sortValue: (s) => s.driverName, render: (s) => s.driverName },
  {
    key: 'departure',
    header: 'Departure',
    align: 'right',
    sortValue: (s) => s.departureTime,
    render: (s) =>
    <span className="font-semibold tabular-nums text-slate-900 dark:text-slate-100">
          {s.departureTime}
        </span>

  },
  {
    key: 'arrival',
    header: 'Arrival',
    align: 'right',
    sortValue: (s) => s.arrivalTime,
    render: (s) => <span className="tabular-nums">{s.arrivalTime}</span>
  },
  {
    key: 'days',
    header: 'Days of week',
    render: (s) => <DayBadges days={s.daysOfWeek} />
  },
  {
    key: 'validity',
    header: 'Validity',
    sortValue: (s) => s.validTo,
    render: (s) =>
    <span className="text-xs tabular-nums text-slate-600 dark:text-slate-400">
          {shortDate(s.validFrom)} → {shortDate(s.validTo)}
        </span>

  },
  {
    key: 'active',
    header: 'Active',
    align: 'right',
    render: (s) =>
    <Switch
      checked={activeMap[s.id]}
      onChange={(next) => setActiveMap((prev) => ({ ...prev, [s.id]: next }))}
      label={`Schedule ${s.id} active`} />


  }];


  const dayTrips = trips.filter((t) => t.serviceDate === serviceDate);

  const tripColumns: Column<Trip>[] = [
  {
    key: 'ref',
    header: 'Trip',
    alwaysVisible: true,
    sortValue: (t) => t.tripRef,
    render: (t) =>
    <div>
          <p className="font-mono text-xs font-semibold tabular-nums text-slate-900 dark:text-slate-100">
            {t.tripRef}
          </p>
          <p className="text-xs text-slate-500">
            Route {t.routeNumber} · {t.registrationNo}
          </p>
        </div>

  },
  { key: 'driver', header: 'Driver', sortValue: (t) => t.driverName, render: (t) => t.driverName },
  {
    key: 'scheduled',
    header: 'Scheduled',
    align: 'right',
    sortValue: (t) => t.scheduledDeparture,
    render: (t) => <span className="tabular-nums">{t.scheduledDeparture}</span>
  },
  {
    key: 'departed',
    header: 'Departed',
    align: 'right',
    render: (t) =>
    <span className="tabular-nums text-slate-600 dark:text-slate-400">
          {timeOnly(t.departedAt)}
        </span>

  },
  {
    key: 'status',
    header: 'Status',
    sortValue: (t) => t.status,
    render: (t) =>
    <div className="space-y-1">
          <div className="flex items-center gap-2">
            <StatusBadge label={t.status} />
            {t.delayMinutes &&
        <span className="text-xs font-semibold tabular-nums text-red-600 dark:text-red-400">
                +{t.delayMinutes}m
              </span>
        }
          </div>
          {t.delayReason &&
      <p className="max-w-[260px] truncate text-xs text-slate-500 dark:text-slate-400">
              {t.delayReason}
            </p>
      }
        </div>

  },
  {
    key: 'occupancy',
    header: 'Occupancy',
    align: 'right',
    sortValue: (t) => t.occupancy,
    render: (t) =>
    <span className="tabular-nums">
          {t.occupancy}/{t.capacity}
        </span>

  },
  {
    key: 'action',
    header: '',
    align: 'right',
    alwaysVisible: true,
    render: (t) =>
    <Button size="sm" onClick={() => setDelayTrip(t)}>
          <ClockAlertIcon className="h-3.5 w-3.5" />
          Log delay
        </Button>

  }];


  const statusCounts = dayTrips.reduce<Record<string, number>>((acc, t) => {
    acc[t.status] = (acc[t.status] ?? 0) + 1;
    return acc;
  }, {});

  return (
    <div className="space-y-6">
      <PageHeader
        title="Timetable & Live Trips"
        subtitle="biz.schedules dispatcher board with generated daily trips and IoT halt telemetry."
        actions={
        <Button variant="primary" onClick={() => setFormOpen(true)}>
            <PlusIcon className="h-4 w-4" />
            Create schedule
          </Button>
        } />
      

      <Tabs
        items={[
        { id: 'timetable', label: 'Timetable dispatcher', count: schedules.length },
        { id: 'trips', label: 'Daily trip execution', count: dayTrips.length },
        { id: 'iot', label: 'IoT halt log inspector' }]
        }
        value={tab}
        onChange={setTab} />
      

      {tab === 'timetable' &&
      <Panel bodyClassName="p-0">
          <DataTable
          rows={schedules}
          columns={scheduleColumns}
          rowKey={(s) => s.id}
          searchValue={(s) =>
          `${s.routeNumber} ${s.routeName} ${s.registrationNo} ${s.driverName}`
          }
          searchPlaceholder="Search route, vehicle or driver…"
          pageSize={8} />
        
        </Panel>
      }

      {tab === 'trips' &&
      <div className="space-y-4">
          <Panel>
            <div className="flex flex-wrap items-center gap-4">
              <label
              htmlFor="trip-date"
              className="text-xs font-semibold text-slate-600 dark:text-slate-300">
              
                Service date
              </label>
              <TextInput
              id="trip-date"
              type="date"
              value={serviceDate}
              onChange={(e) => setServiceDate(e.target.value)}
              className="w-[170px] tabular-nums" />
            
              <div className="flex flex-wrap items-center gap-2">
                {[
              'SCHEDULED',
              'BOARDING',
              'DEPARTED',
              'IN_PROGRESS',
              'COMPLETED',
              'CANCELLED',
              'DELAYED'].
              map((status) =>
              <span key={status} className="inline-flex items-center gap-1.5">
                    <StatusBadge label={status} />
                    <span className="text-xs font-semibold tabular-nums text-slate-500">
                      {statusCounts[status] ?? 0}
                    </span>
                  </span>
              )}
              </div>
            </div>
          </Panel>
          <Panel bodyClassName="p-0" title={`Trips for ${shortDate(serviceDate)}`}>
            <DataTable
            rows={dayTrips}
            columns={tripColumns}
            rowKey={(t) => t.id}
            searchValue={(t) =>
            `${t.tripRef} ${t.routeNumber} ${t.registrationNo} ${t.driverName} ${t.status}`
            }
            searchPlaceholder="Search trip, vehicle or driver…"
            pageSize={8}
            emptyMessage="No trips generated for the selected service date." />
          
          </Panel>
        </div>
      }

      {tab === 'iot' &&
      <Panel
        title="IoT trip halt log"
        description="biz.trip_halt_log — boarding and alighting counts streamed per halt with running occupancy.">
        
          <HaltLogInspector />
        </Panel>
      }

      <ScheduleFormModal open={formOpen} onClose={() => setFormOpen(false)} />
      <DelayReasonModal
        open={Boolean(delayTrip)}
        trip={delayTrip}
        onClose={() => setDelayTrip(null)}
        onSave={saveDelay} />
      
    </div>);

}