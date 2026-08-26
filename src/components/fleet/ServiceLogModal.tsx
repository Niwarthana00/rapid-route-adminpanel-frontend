import React from 'react';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { Field, Select, TextArea, TextInput } from '../ui/Field';
import { vehicles } from '../../data/fleet';

export function ServiceLogModal({
  open,
  onClose



}: {open: boolean;onClose: () => void;}) {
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
          <Button variant="primary" onClick={onClose}>
            Save log entry
          </Button>
        </>
      }>
      
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Vehicle" htmlFor="m-vehicle">
          <Select id="m-vehicle" defaultValue="V-8891">
            {vehicles.map((v) =>
            <option key={v.id} value={v.id}>
                {v.registrationNo} · {v.make} {v.model}
              </option>
            )}
          </Select>
        </Field>
        <Field label="Service type" htmlFor="m-type">
          <Select id="m-type" defaultValue="REPAIR">
            <option value="ROUTINE">ROUTINE</option>
            <option value="REPAIR">REPAIR</option>
            <option value="INSPECTION">INSPECTION</option>
          </Select>
        </Field>
        <Field label="Service date" htmlFor="m-date">
          <TextInput id="m-date" type="date" defaultValue="2026-08-25" />
        </Field>
        <Field label="Next service date" htmlFor="m-next">
          <TextInput id="m-next" type="date" defaultValue="2026-11-25" />
        </Field>
        <Field label="Odometer (km)" htmlFor="m-odo">
          <TextInput
            id="m-odo"
            type="number"
            defaultValue={528770}
            className="tabular-nums" />
          
        </Field>
        <Field label="Cost (LKR)" htmlFor="m-cost">
          <TextInput
            id="m-cost"
            type="number"
            defaultValue={184500}
            className="tabular-nums" />
          
        </Field>
        <Field label="Performed by" htmlFor="m-by" className="sm:col-span-2">
          <TextInput id="m-by" defaultValue="Moratuwa Service Bay" />
        </Field>
        <Field label="Work notes" htmlFor="m-notes" className="sm:col-span-2">
          <TextArea
            id="m-notes"
            defaultValue="Gearbox overhaul, clutch plate replacement. Road test pending." />
          
        </Field>
      </div>
    </Modal>);

}