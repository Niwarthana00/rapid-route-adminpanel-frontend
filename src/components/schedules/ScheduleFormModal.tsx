import React, { useState } from 'react';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { Field, Select, TextInput } from '../ui/Field';
import { Switch } from '../ui/Switch';
import { routes } from '../../data/routes';
import { vehicles } from '../../data/fleet';
import { drivers } from '../../data/drivers';
import { DayOfWeek } from '../../types/biz';
import { cn } from '../../utils/cn';

const DAYS: DayOfWeek[] = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'];

export function ScheduleFormModal({
  open,
  onClose



}: {open: boolean;onClose: () => void;}) {
  const [days, setDays] = useState<DayOfWeek[]>(['MON', 'TUE', 'WED', 'THU', 'FRI']);
  const [active, setActive] = useState(true);

  const toggle = (day: DayOfWeek) =>
  setDays((prev) =>
  prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day]
  );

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
          <Button variant="primary" onClick={onClose}>
            Create schedule
          </Button>
        </>
      }>
      
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Route" htmlFor="s-route" className="sm:col-span-2">
          <Select id="s-route" defaultValue="R-138">
            {routes.map((r) =>
            <option key={r.id} value={r.id}>
                {r.routeNumber} — {r.name}
              </option>
            )}
          </Select>
        </Field>
        <Field label="Vehicle" htmlFor="s-vehicle">
          <Select id="s-vehicle" defaultValue="V-4829">
            {vehicles.
            filter((v) => v.status === 'IN_SERVICE').
            map((v) =>
            <option key={v.id} value={v.id}>
                  {v.registrationNo} · {v.seatingCapacity} seats
                </option>
            )}
          </Select>
        </Field>
        <Field label="Driver" htmlFor="s-driver">
          <Select id="s-driver" defaultValue="D-1001">
            {drivers.
            filter((d) => d.status === 'ACTIVE').
            map((d) =>
            <option key={d.id} value={d.id}>
                  {d.fullName} · Class {d.licenseClass}
                </option>
            )}
          </Select>
        </Field>
        <Field label="Departure time" htmlFor="s-dep">
          <TextInput id="s-dep" type="time" defaultValue="05:30" className="tabular-nums" />
        </Field>
        <Field label="Arrival time" htmlFor="s-arr">
          <TextInput id="s-arr" type="time" defaultValue="06:45" className="tabular-nums" />
        </Field>
        <Field label="Valid from" htmlFor="s-from">
          <TextInput id="s-from" type="date" defaultValue="2026-09-01" />
        </Field>
        <Field label="Valid to" htmlFor="s-to">
          <TextInput id="s-to" type="date" defaultValue="2026-12-31" />
        </Field>
        <div className="sm:col-span-2">
          <p className="mb-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300">
            Days of week
          </p>
          <div className="flex flex-wrap gap-1.5">
            {DAYS.map((day) => {
              const on = days.includes(day);
              return (
                <button
                  key={day}
                  type="button"
                  aria-pressed={on}
                  onClick={() => toggle(day)}
                  className={cn(
                    'h-9 w-14 rounded border text-xs font-semibold transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600',
                    on ?
                    'border-blue-600 bg-blue-600 text-white' :
                    'border-slate-200 bg-white text-slate-500 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400 dark:hover:bg-slate-800'
                  )}>
                  
                  {day}
                </button>);

            })}
          </div>
        </div>
        <div className="flex items-center justify-between rounded border border-slate-200 px-3 py-2.5 dark:border-slate-700 sm:col-span-2">
          <div>
            <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
              Activate immediately
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Trips will be generated from the validity start date.
            </p>
          </div>
          <Switch checked={active} onChange={setActive} label="Activate immediately" />
        </div>
      </div>
    </Modal>);

}