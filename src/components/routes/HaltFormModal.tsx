import React, { useState } from 'react';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { Field, Select, TextInput } from '../ui/Field';
import { Switch } from '../ui/Switch';
import { Halt } from '../../types/core';

const PROVINCES = [
  'Western',
  'Central',
  'Southern',
  'Northern',
  'Eastern',
  'North Western',
  'North Central',
  'Uva',
  'Sabaragamuwa',
];

export interface HaltFormModalProps {
  open: boolean;
  onClose: () => void;
  onSave?: (halt: Partial<Halt>) => void;
}

export function HaltFormModal({ open, onClose, onSave }: HaltFormModalProps) {
  const [name, setName] = useState('');
  const [district, setDistrict] = useState('Colombo');
  const [province, setProvince] = useState('Western');
  const [address, setAddress] = useState('');
  const [lat, setLat] = useState('6.9344');
  const [lng, setLng] = useState('79.8525');
  const [isTerminal, setIsTerminal] = useState(false);

  const handleSave = () => {
    if (onSave) {
      onSave({
        name,
        district,
        province,
        address,
        lat: parseFloat(lat) || 6.9344,
        lng: parseFloat(lng) || 79.8525,
        isTerminal,
      });
    }
    onClose();
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      size="lg"
      title="Register halt"
      description="Halts write to core.halts with a PostGIS geography(Point, 4326) location."
      footer={
        <>
          <Button onClick={onClose}>Cancel</Button>
          <Button variant="primary" onClick={handleSave}>
            Register halt
          </Button>
        </>
      }>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Halt name" htmlFor="h-name" className="sm:col-span-2">
          <TextInput
            id="h-name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Fort Railway Station Bus Stand"
          />
        </Field>
        <Field label="District" htmlFor="h-district">
          <TextInput
            id="h-district"
            value={district}
            onChange={(e) => setDistrict(e.target.value)}
            placeholder="Colombo"
          />
        </Field>
        <Field label="Province" htmlFor="h-province">
          <Select
            id="h-province"
            value={province}
            onChange={(e) => setProvince(e.target.value)}>
            {PROVINCES.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </Select>
        </Field>
        <Field label="Address / Landmark" htmlFor="h-addr" className="sm:col-span-2">
          <TextInput
            id="h-addr"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder="Olcott Mawatha, Colombo 11"
          />
        </Field>
        <Field label="Latitude (WGS84)" htmlFor="h-lat">
          <TextInput
            id="h-lat"
            type="number"
            step="0.0001"
            value={lat}
            onChange={(e) => setLat(e.target.value)}
            className="tabular-nums"
          />
        </Field>
        <Field label="Longitude (WGS84)" htmlFor="h-lng">
          <TextInput
            id="h-lng"
            type="number"
            step="0.0001"
            value={lng}
            onChange={(e) => setLng(e.target.value)}
            className="tabular-nums"
          />
        </Field>
        <div className="flex items-center justify-between rounded border border-slate-200 p-3 dark:border-slate-800 sm:col-span-2">
          <div>
            <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              Terminal or Depot status
            </p>
            <p className="text-xs text-slate-500">
              Terminals permit layovers, crew reliefs, and origin/destination starts.
            </p>
          </div>
          <Switch
            checked={isTerminal}
            onChange={setIsTerminal}
            aria-label="Terminal status"
          />
        </div>
      </div>
    </Modal>
  );
}