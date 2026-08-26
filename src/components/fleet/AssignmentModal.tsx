import React, { useState } from 'react';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { Field, Select, TextInput } from '../ui/Field';
import { Switch } from '../ui/Switch';
import { drivers } from '../../data/drivers';
import { vehicles } from '../../data/fleet';

export function AssignmentModal({
  open,
  onClose



}: {open: boolean;onClose: () => void;}) {
  const [isCurrent, setIsCurrent] = useState(true);

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Driver–bus assignment"
      description="Rosters write to core.driver_assignments. Only one current assignment per vehicle."
      footer={
      <>
          <Button onClick={onClose}>Cancel</Button>
          <Button variant="primary" onClick={onClose}>
            Save assignment
          </Button>
        </>
      }>
      
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Driver" htmlFor="a-driver" className="sm:col-span-2">
          <Select id="a-driver" defaultValue="D-1006">
            {drivers.
            filter((d) => d.status === 'ACTIVE').
            map((d) =>
            <option key={d.id} value={d.id}>
                  {d.fullName} · Class {d.licenseClass}
                  {d.assignedVehicle ? ` · on ${d.assignedVehicle}` : ' · unassigned'}
                </option>
            )}
          </Select>
        </Field>
        <Field label="Vehicle" htmlFor="a-vehicle" className="sm:col-span-2">
          <Select id="a-vehicle" defaultValue="V-2214">
            {vehicles.
            filter((v) => v.status !== 'RETIRED').
            map((v) =>
            <option key={v.id} value={v.id}>
                  {v.registrationNo} · {v.seatingCapacity} seats · {v.depot}
                </option>
            )}
          </Select>
        </Field>
        <Field label="Assigned from" htmlFor="a-from">
          <TextInput id="a-from" type="date" defaultValue="2026-08-25" />
        </Field>
        <Field label="Assigned to" htmlFor="a-to" hint="Leave blank for open-ended">
          <TextInput id="a-to" type="date" />
        </Field>
        <div className="flex items-center justify-between rounded border border-slate-200 px-3 py-2.5 dark:border-slate-700 sm:col-span-2">
          <div>
            <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
              Set as current assignment
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Supersedes any existing current roster entry for this vehicle.
            </p>
          </div>
          <Switch
            checked={isCurrent}
            onChange={setIsCurrent}
            label="Set as current assignment" />
          
        </div>
      </div>
    </Modal>);

}