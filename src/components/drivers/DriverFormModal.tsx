import React, { useEffect, useState } from 'react';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { Field, Select, TextArea, TextInput } from '../ui/Field';
import { Driver, LicenseClass } from '../../types/core';

export interface DriverFormModalProps {
  open: boolean;
  onClose: () => void;
  driver?: Driver | null;
  initial?: Driver | null;
  onSave?: (saved: Driver) => void;
}

export function DriverFormModal({
  open,
  onClose,
  driver,
  initial,
  onSave,
}: DriverFormModalProps) {
  const current = driver || initial || null;
  const editing = Boolean(current);

  const [fullName, setFullName] = useState('');
  const [nic, setNic] = useState('');
  const [licenseNo, setLicenseNo] = useState('');
  const [licenseClass, setLicenseClass] = useState<LicenseClass>('D');
  const [licenseExpiry, setLicenseExpiry] = useState('2030-12-31');
  const [phone, setPhone] = useState('');
  const [emergencyContact, setEmergencyContact] = useState('');
  const [address, setAddress] = useState('');
  const [dob, setDob] = useState('1990-01-01');
  const [gender, setGender] = useState<'MALE' | 'FEMALE'>('MALE');
  const [notes, setNotes] = useState('');

  // Sync modal state whenever the modal opens or a different driver is selected
  useEffect(() => {
    if (open) {
      setFullName(current?.fullName ?? '');
      setNic(current?.nic ?? '');
      setLicenseNo(current?.licenseNo ?? '');
      setLicenseClass(current?.licenseClass ?? 'D');
      setLicenseExpiry(current?.licenseExpiry ?? '2030-12-31');
      setPhone(current?.phone ?? '');
      setEmergencyContact(current?.emergencyContact ?? '');
      setAddress(current?.address ?? '');
      setDob(current?.dob ?? '1990-01-01');
      setGender(current?.gender ?? 'MALE');
      setNotes(current?.notes ?? '');
    }
  }, [open, current]);

  const handleSave = () => {
    if (onSave) {
      onSave({
        id: current?.id || `D-${Date.now()}`,
        fullName,
        nic,
        licenseNo,
        licenseClass,
        licenseExpiry,
        phone,
        emergencyContact,
        address,
        dob,
        gender,
        status: current?.status ?? 'ACTIVE',
        onDuty: current?.onDuty ?? false,
        assignedVehicle: current?.assignedVehicle ?? null,
        avatar: current?.avatar ?? '',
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
      title={editing ? `Edit driver — ${current?.fullName}` : 'Add driver'}
      description="Records write to core.drivers. License class and expiry drive compliance checks."
      footer={
        <>
          <Button onClick={onClose}>Cancel</Button>
          <Button variant="primary" onClick={handleSave}>
            {editing ? 'Save changes' : 'Create driver'}
          </Button>
        </>
      }>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Full name" htmlFor="d-name" className="sm:col-span-2">
          <TextInput
            id="d-name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="e.g. Nuwan Perera"
          />
        </Field>
        <Field label="NIC" htmlFor="d-nic">
          <TextInput
            id="d-nic"
            value={nic}
            onChange={(e) => setNic(e.target.value)}
            placeholder="198712345678"
            className="tabular-nums"
          />
        </Field>
        <Field label="License number" htmlFor="d-lic">
          <TextInput
            id="d-lic"
            value={licenseNo}
            onChange={(e) => setLicenseNo(e.target.value)}
            placeholder="B-9876543"
            className="tabular-nums"
          />
        </Field>
        <Field label="License class" htmlFor="d-class">
          <Select
            id="d-class"
            value={licenseClass}
            onChange={(e) => setLicenseClass(e.target.value as LicenseClass)}>
            <option value="D">Class D — Heavy omnibus</option>
            <option value="DE">Class DE — Articulated heavy omnibus</option>
          </Select>
        </Field>
        <Field label="License expiry date" htmlFor="d-exp">
          <TextInput
            id="d-exp"
            type="date"
            value={licenseExpiry}
            onChange={(e) => setLicenseExpiry(e.target.value)}
          />
        </Field>
        <Field label="Phone" htmlFor="d-phone">
          <TextInput
            id="d-phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+94 77 123 4567"
            className="tabular-nums"
          />
        </Field>
        <Field label="Emergency contact" htmlFor="d-emg">
          <TextInput
            id="d-emg"
            type="tel"
            value={emergencyContact}
            onChange={(e) => setEmergencyContact(e.target.value)}
            placeholder="+94 71 987 6543"
            className="tabular-nums"
          />
        </Field>
        <Field label="Date of birth" htmlFor="d-dob">
          <TextInput
            id="d-dob"
            type="date"
            value={dob}
            onChange={(e) => setDob(e.target.value)}
          />
        </Field>
        <Field label="Gender" htmlFor="d-gender">
          <Select
            id="d-gender"
            value={gender}
            onChange={(e) => setGender(e.target.value as 'MALE' | 'FEMALE')}>
            <option value="MALE">Male</option>
            <option value="FEMALE">Female</option>
          </Select>
        </Field>
        <Field label="Residential address" htmlFor="d-addr" className="sm:col-span-2">
          <TextInput
            id="d-addr"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder="No. 45, Kandy Road, Kadawatha"
          />
        </Field>
        <Field label="Administrative notes" htmlFor="d-notes" className="sm:col-span-2">
          <TextArea
            id="d-notes"
            rows={2}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Route experience, prior warnings, special qualifications..."
          />
        </Field>
      </div>
    </Modal>
  );
}