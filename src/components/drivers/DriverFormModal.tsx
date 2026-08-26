import React from 'react';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { Field, Select, TextArea, TextInput } from '../ui/Field';
import { Driver } from '../../types/core';

interface DriverFormModalProps {
  open: boolean;
  onClose: () => void;
  driver: Driver | null;
}

export function DriverFormModal({ open, onClose, driver }: DriverFormModalProps) {
  const editing = Boolean(driver);

  return (
    <Modal
      open={open}
      onClose={onClose}
      size="lg"
      title={editing ? `Edit driver — ${driver?.fullName}` : 'Add driver'}
      description="Records write to core.drivers. License class and expiry drive compliance checks."
      footer={
      <>
          <Button onClick={onClose}>Cancel</Button>
          <Button variant="primary" onClick={onClose}>
            {editing ? 'Save changes' : 'Create driver'}
          </Button>
        </>
      }>
      
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Full name" htmlFor="d-name" className="sm:col-span-2">
          <TextInput
            id="d-name"
            defaultValue={driver?.fullName ?? ''}
            placeholder="e.g. Nuwan Perera" />
          
        </Field>
        <Field label="NIC" htmlFor="d-nic">
          <TextInput
            id="d-nic"
            defaultValue={driver?.nic ?? ''}
            placeholder="12 digit NIC"
            className="tabular-nums" />
          
        </Field>
        <Field label="Date of birth" htmlFor="d-dob">
          <TextInput id="d-dob" type="date" defaultValue={driver?.dob ?? ''} />
        </Field>
        <Field label="License number" htmlFor="d-license">
          <TextInput
            id="d-license"
            defaultValue={driver?.licenseNo ?? ''}
            className="tabular-nums" />
          
        </Field>
        <Field label="License class" htmlFor="d-class" hint="D — buses up to 32 seats · DE — articulated / heavy">
          <Select id="d-class" defaultValue={driver?.licenseClass ?? 'D'}>
            <option value="D">D</option>
            <option value="DE">DE</option>
          </Select>
        </Field>
        <Field label="License expiry" htmlFor="d-expiry">
          <TextInput
            id="d-expiry"
            type="date"
            defaultValue={driver?.licenseExpiry ?? ''} />
          
        </Field>
        <Field label="Gender" htmlFor="d-gender">
          <Select id="d-gender" defaultValue={driver?.gender ?? 'MALE'}>
            <option value="MALE">MALE</option>
            <option value="FEMALE">FEMALE</option>
          </Select>
        </Field>
        <Field label="Phone" htmlFor="d-phone">
          <TextInput
            id="d-phone"
            defaultValue={driver?.phone ?? ''}
            placeholder="+94 7X XXX XXXX" />
          
        </Field>
        <Field label="Emergency contact" htmlFor="d-emergency">
          <TextInput
            id="d-emergency"
            defaultValue={driver?.emergencyContact ?? ''}
            placeholder="+94 7X XXX XXXX" />
          
        </Field>
        <Field label="Address" htmlFor="d-address" className="sm:col-span-2">
          <TextInput id="d-address" defaultValue={driver?.address ?? ''} />
        </Field>
        <Field label="Status" htmlFor="d-status">
          <Select id="d-status" defaultValue={driver?.status ?? 'ACTIVE'}>
            <option value="ACTIVE">ACTIVE</option>
            <option value="INACTIVE">INACTIVE</option>
          </Select>
        </Field>
        <Field label="Assigned vehicle" htmlFor="d-vehicle">
          <TextInput
            id="d-vehicle"
            defaultValue={driver?.assignedVehicle ?? ''}
            placeholder="Unassigned" />
          
        </Field>
        <Field label="Notes" htmlFor="d-notes" className="sm:col-span-2">
          <TextArea id="d-notes" defaultValue={driver?.notes ?? ''} />
        </Field>
      </div>
    </Modal>);

}