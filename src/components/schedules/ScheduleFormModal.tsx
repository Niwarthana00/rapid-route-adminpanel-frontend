import React, { useState } from 'react';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { Field, Select, TextInput } from '../ui/Field';
import { Switch } from '../ui/Switch';
import { Driver, TransitRoute, Vehicle } from '../../types/core';
import { DayOfWeek, Schedule } from '../../types/biz';
import { cn } from '../../utils/cn';

const DAYS: DayOfWeek[] = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'];

export interface ScheduleFormModalProps {
  open: boolean;
  onClose: () => void;
  routes?: TransitRoute[];
  vehicles?: Vehicle[];
  drivers?: Driver[];
  onSave?: (schedule: Partial<Schedule>) => void;
}

export function ScheduleFormModal({
  open,
  onClose,
  routes = [],
  vehicles = [],
  drivers = [],
  onSave,
}: ScheduleFormModalProps) {
  const [routeId, setRouteId] = useState(routes[0]?.id || '');
  const [vehicleId, setVehicleId] = useState(vehicles[0]?.id || '');
  const [driverId, setDriverId] = useState(drivers[0]?.id || '');
  const [departureTime, setDepartureTime] = useState('06:00');
  const [arrivalTime, setArrivalTime] = useState('07:15');
  const [validFrom, setValidFrom] = useState(new Date().toISOString().split('T')[0]);
  const [validTo, setValidTo] = useState('2026-12-31');
  const [days, setDays] = useState<DayOfWeek[]>(['MON', 'TUE', 'WED', 'THU', 'FRI']);
  const [active, setActive] = useState(true);

  const toggle = (day: DayOfWeek) =>
    setDays((prev) =>
      prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day]
    );

  const handleSave = () => {
    const selectedRoute = routes.find((r) => r.id === routeId) || routes[0];
    const selectedVeh = vehicles.find((v) => v.id === vehicleId) || vehicles[0];
    const selectedDrv = drivers.find((d) => d.id === driverId) || drivers[0];

    if (onSave) {
      onSave({
        routeId: selectedRoute?.id || '',
        routeNumber: selectedRoute?.routeNumber || '000',
        routeName: selectedRoute?.name || '',
        vehicleId: selectedVeh?.id || '',
        registrationNo: selectedVeh?.registrationNo || '',
        driverId: selectedDrv?.id || '',
        driverName: selectedDrv?.fullName || '',
        departureTime,
        arrivalTime,
        daysOfWeek: days,
        validFrom,
        validTo,
        isActive: active,
      });
    }
    onClose();
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      size="lg"
      title="Create schedule"
      description="Timetable entries write to biz.schedules and generate daily trips automatically."
      footer={
        <>
          <Button onClick={onClose}>Cancel</Button>
          <Button variant="primary" onClick={handleSave}>
            Create schedule
          </Button>
        </>
      }>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Route" htmlFor="s-route" className="sm:col-span-2">
          <Select
            id="s-route"
            value={routeId}
            onChange={(e) => setRouteId(e.target.value)}>
            {routes.map((r) => (
              <option key={r.id} value={r.id}>
                {r.routeNumber} — {r.name}
              </option>
            ))}
          </Select>
        </Field>
        <Field label="Vehicle" htmlFor="s-vehicle">
          <Select
            id="s-vehicle"
            value={vehicleId}
            onChange={(e) => setVehicleId(e.target.value)}>
            {vehicles
              .filter((v) => v.status === 'IN_SERVICE')
              .map((v) => (
                <option key={v.id} value={v.id}>
                  {v.registrationNo} · {v.seatingCapacity} seats
                </option>
              ))}
          </Select>
        </Field>
        <Field label="Assigned driver" htmlFor="s-driver">
          <Select
            id="s-driver"
            value={driverId}
            onChange={(e) => setDriverId(e.target.value)}>
            {drivers
              .filter((d) => d.status === 'ACTIVE')
              .map((d) => (
                <option key={d.id} value={d.id}>
                  {d.fullName} · Class {d.licenseClass}
                </option>
              ))}
          </Select>
        </Field>
        <Field label="Departure time" htmlFor="s-dep">
          <TextInput
            id="s-dep"
            type="time"
            value={departureTime}
            onChange={(e) => setDepartureTime(e.target.value)}
          />
        </Field>
        <Field label="Expected arrival" htmlFor="s-arr">
          <TextInput
            id="s-arr"
            type="time"
            value={arrivalTime}
            onChange={(e) => setArrivalTime(e.target.value)}
          />
        </Field>
        <Field label="Effective from" htmlFor="s-from">
          <TextInput
            id="s-from"
            type="date"
            value={validFrom}
            onChange={(e) => setValidFrom(e.target.value)}
          />
        </Field>
        <Field label="Effective to" htmlFor="s-to">
          <TextInput
            id="s-to"
            type="date"
            value={validTo}
            onChange={(e) => setValidTo(e.target.value)}
          />
        </Field>
        <div className="sm:col-span-2">
          <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">
            Operating days of week
          </p>
          <div className="mt-2 flex flex-wrap gap-2">
            {DAYS.map((day) => {
              const on = days.includes(day);
              return (
                <button
                  key={day}
                  type="button"
                  onClick={() => toggle(day)}
                  className={cn(
                    'rounded border px-3 py-1.5 text-xs font-semibold transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600',
                    on
                      ? 'border-blue-600 bg-blue-600 text-white'
                      : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
                  )}>
                  {day}
                </button>
              );
            })}
          </div>
        </div>
        <div className="flex items-center justify-between rounded border border-slate-200 p-3 dark:border-slate-800 sm:col-span-2">
          <div>
            <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              Active schedule status
            </p>
            <p className="text-xs text-slate-500">
              Daily automated cron generates dispatch trips for this entry.
            </p>
          </div>
          <Switch
            checked={active}
            onChange={setActive}
            aria-label="Active schedule status"
          />
        </div>
      </div>
    </Modal>
  );
}