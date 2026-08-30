import React, { useState } from 'react';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { Field, Select, TextArea, TextInput } from '../ui/Field';
import { MaintenanceLog, MaintenanceType, Vehicle } from '../../types/core';

export interface ServiceLogModalProps {
  open: boolean;
  onClose: () => void;
  vehicles?: Vehicle[];
  onSave?: (log: Partial<MaintenanceLog>) => void;
}

export function ServiceLogModal({
  open,
  onClose,
  vehicles = [],
  onSave,
}: ServiceLogModalProps) {
  const [vehicleId, setVehicleId] = useState(vehicles[0]?.id || '');
  const [type, setType] = useState<MaintenanceType>('ROUTINE');
  const [serviceDate, setServiceDate] = useState(new Date().toISOString().split('T')[0]);
  const [nextServiceDate, setNextServiceDate] = useState('');
  const [odometerKm, setOdometerKm] = useState(0);
  const [costLkr, setCostLkr] = useState(0);
  const [performedBy, setPerformedBy] = useState('');
  const [notes, setNotes] = useState('');

  const handleSave = () => {
    const selectedVeh = vehicles.find((v) => v.id === vehicleId) || vehicles[0];
    if (onSave) {
      onSave({
        vehicleId: selectedVeh?.id || '',
        registrationNo: selectedVeh?.registrationNo || '',
        type,
        serviceDate,
        nextServiceDate: nextServiceDate || serviceDate,
        odometerKm: Number(odometerKm) || 0,
        costLkr: Number(costLkr) || 0,
        performedBy,
        notes,
      });
    }
    onClose();
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      size="lg"
      title="Log service & repair"
      description="Writes to core.maintenance_logs and updates the vehicle odometer."
      footer={
        <>
          <Button onClick={onClose}>Cancel</Button>
          <Button variant="primary" onClick={handleSave}>
            Save log entry
          </Button>
        </>
      }>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Vehicle" htmlFor="m-vehicle">
          <Select
            id="m-vehicle"
            value={vehicleId}
            onChange={(e) => setVehicleId(e.target.value)}>
            {vehicles.map((v) => (
              <option key={v.id} value={v.id}>
                {v.registrationNo} · {v.make} {v.model}
              </option>
            ))}
          </Select>
        </Field>
        <Field label="Service type" htmlFor="m-type">
          <Select
            id="m-type"
            value={type}
            onChange={(e) => setType(e.target.value as MaintenanceType)}>
            <option value="ROUTINE">ROUTINE</option>
            <option value="REPAIR">REPAIR</option>
            <option value="INSPECTION">INSPECTION</option>
          </Select>
        </Field>
        <Field label="Service date" htmlFor="m-date">
          <TextInput
            id="m-date"
            type="date"
            value={serviceDate}
            onChange={(e) => setServiceDate(e.target.value)}
          />
        </Field>
        <Field label="Next service date" htmlFor="m-next">
          <TextInput
            id="m-next"
            type="date"
            value={nextServiceDate}
            onChange={(e) => setNextServiceDate(e.target.value)}
          />
        </Field>
        <Field label="Odometer (km)" htmlFor="m-odo">
          <TextInput
            id="m-odo"
            type="number"
            value={odometerKm || ''}
            onChange={(e) => setOdometerKm(Number(e.target.value))}
            className="tabular-nums"
          />
        </Field>
        <Field label="Cost (LKR)" htmlFor="m-cost">
          <TextInput
            id="m-cost"
            type="number"
            value={costLkr || ''}
            onChange={(e) => setCostLkr(Number(e.target.value))}
            className="tabular-nums"
          />
        </Field>
        <Field label="Performed by / Vendor" htmlFor="m-vendor" className="sm:col-span-2">
          <TextInput
            id="m-vendor"
            value={performedBy}
            onChange={(e) => setPerformedBy(e.target.value)}
            placeholder="e.g. Central Depot Workshop or Lanka Auto Care"
          />
        </Field>
        <Field label="Work notes" htmlFor="m-notes" className="sm:col-span-2">
          <TextArea
            id="m-notes"
            rows={3}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Replaced worn components, fluid flush, compliance test passed."
          />
        </Field>
      </div>
    </Modal>
  );
}