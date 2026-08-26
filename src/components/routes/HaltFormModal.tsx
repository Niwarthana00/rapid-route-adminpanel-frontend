import React from 'react';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { Field, Select, TextInput } from '../ui/Field';
import { Switch } from '../ui/Switch';

const PROVINCES = [
'Western',
'Central',
'Southern',
'Northern',
'Eastern',
'North Western',
'North Central',
'Uva',
'Sabaragamuwa'];


export function HaltFormModal({
  open,
  onClose



}: {open: boolean;onClose: () => void;}) {
  const [isTerminal, setIsTerminal] = React.useState(false);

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
          <Button variant="primary" onClick={onClose}>
            Register halt
          </Button>
        </>
      }>
      
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Halt name" htmlFor="h-name" className="sm:col-span-2">
          <TextInput id="h-name" placeholder="e.g. Nugegoda Super Market" />
        </Field>
        <Field label="District" htmlFor="h-district">
          <TextInput id="h-district" placeholder="Colombo" />
        </Field>
        <Field label="Province" htmlFor="h-province">
          <Select id="h-province" defaultValue="Western">
            {PROVINCES.map((p) =>
            <option key={p} value={p}>
                {p}
              </option>
            )}
          </Select>
        </Field>
        <Field label="Address" htmlFor="h-address" className="sm:col-span-2">
          <TextInput id="h-address" placeholder="High Level Rd, Nugegoda" />
        </Field>
        <Field label="Latitude" htmlFor="h-lat">
          <TextInput
            id="h-lat"
            type="number"
            step="0.0001"
            placeholder="6.8649"
            className="tabular-nums" />
          
        </Field>
        <Field label="Longitude" htmlFor="h-lng">
          <TextInput
            id="h-lng"
            type="number"
            step="0.0001"
            placeholder="79.8997"
            className="tabular-nums" />
          
        </Field>
        <div className="flex items-center justify-between rounded border border-slate-200 px-3 py-2.5 dark:border-slate-700 sm:col-span-2">
          <div>
            <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
              Terminal halt
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Terminals can be selected as a route origin or destination.
            </p>
          </div>
          <Switch checked={isTerminal} onChange={setIsTerminal} label="Terminal halt" />
        </div>
        <div className="rounded border border-slate-200 bg-slate-50 px-3 py-2.5 font-mono text-xs text-slate-600 dark:border-slate-700 dark:bg-slate-800/50 dark:text-slate-300 sm:col-span-2">
          ST_SetSRID(ST_MakePoint(lng, lat), 4326)
        </div>
      </div>
    </Modal>);

}