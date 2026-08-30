import React, { useState } from 'react';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { Field, Select, TextInput } from '../ui/Field';
import { Switch } from '../ui/Switch';
import { Driver, Vehicle } from '../../types/core';

export interface AssignmentModalProps {
  open: boolean;
  onClose: () => void;
  drivers?: Driver[];
  vehicles?: Vehicle[];
  onSave?: (assignment: any) => void;
}

export function AssignmentModal({
  open,
  onClose,
  drivers = [],
  vehicles = [],
  onSave,
}: AssignmentModalProps) {
  const [driverId, setDriverId] = useState(drivers[0]?.id || '');
  const [vehicleId, setVehicleId] = useState(vehicles[0]?.id || '');
  const [startDate, setStartDate] = useState(new Date().toISOString().split('T')[0]);
  const [endDate, setEndDate] = useState('');
  const [isCurrent, setIsCurrent] = useState(true);

  const handleSave = () => {
    if (onSave) {
      onSave({
        driverId: driverId || drivers[0]?.id,
        vehicleId: vehicleId || vehicles[0]?.id,
        startDate,
        endDate: endDate || null,
        isCurrent,
      });
    }
    onClose();
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Driver–bus assignment"
      description="Rosters write to core.driver_assignments. Only one current assignment per vehicle."
      footer={
        <>
          <Button onClick={onClose}>Cancel</Button>
          <Button variant="primary" onClick={handleSave}>
            Save assignment
          </Button>
        </>
      }>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Driver" htmlFor="a-driver" className="sm:col-span-2">
          <Select
            id="a-driver"
            value={driverId}
            onChange={(e) => setDriverId(e.target.value)}>
            {drivers
              .filter((d) => d.status === 'ACTIVE')
              .map((d) => (
                <option key={d.id} value={d.id}>
                  {d.fullName} · Class {d.licenseClass}
                  {d.assignedVehicle ? ` · on ${d.assignedVehicle}` : ' · unassigned'}
                </option>
              ))}
          </Select>
        </Field>
        <Field label="Vehicle" htmlFor="a-vehicle" className="sm:col-span-2">
          <Select
            id="a-vehicle"
            value={vehicleId}
            onChange={(e) => setVehicleId(e.target.value)}>
            {vehicles
              .filter((v) => v.status !== 'RETIRED')
              .map((v) => (
                <option key={v.id} value={v.id}>
                  {v.registrationNo} · {v.seatingCapacity} seats · {v.depot}
                </option>
              ))}
          </Select>
        </Field>
        <Field label="Assigned from" htmlFor="a-from">
          <TextInput
            id="a-from"
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
          />
        </Field>
        <Field label="Assigned to" htmlFor="a-to" hint="Leave blank for open-ended">
          <TextInput
            id="a-to"
            type="date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
          />
        </Field>
        <div className="flex items-center justify-between rounded border border-slate-200 p-3 dark:border-slate-800 sm:col-span-2">
          <div>
            <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              Set as current active assignment
            </p>
            <p className="text-xs text-slate-500">
              Closes any prior active assignment for this vehicle.
            </p>
          </div>
          <Switch
            checked={isCurrent}
            onChange={setIsCurrent}
            aria-label="Set as current active assignment"
          />
        </div>
      </div>
    </Modal>
  );
}