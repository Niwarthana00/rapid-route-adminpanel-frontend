import React from 'react';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { Field, Select, TextInput } from '../ui/Field';
import { halts } from '../../data/routes';
import { TransitRoute } from '../../types/core';

interface RouteFormModalProps {
  open: boolean;
  onClose: () => void;
  route: TransitRoute | null;
}

export function RouteFormModal({ open, onClose, route }: RouteFormModalProps) {
  const editing = Boolean(route);
  return (
    <Modal
      open={open}
      onClose={onClose}
      size="lg"
      title={editing ? `Edit route ${route?.routeNumber}` : 'Create route'}
      description="Routes write to core.routes; halt sequences are stored in core.route_halts."
      footer={
      <>
          <Button onClick={onClose}>Cancel</Button>
          <Button variant="primary" onClick={onClose}>
            {editing ? 'Save route' : 'Create route'}
          </Button>
        </>
      }>
      
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Route number" htmlFor="r-number">
          <TextInput
            id="r-number"
            defaultValue={route?.routeNumber ?? ''}
            placeholder="e.g. 138"
            className="tabular-nums" />
          
        </Field>
        <Field label="Route name" htmlFor="r-name">
          <TextInput
            id="r-name"
            defaultValue={route?.name ?? ''}
            placeholder="Pettah - Maharagama / Kottawa" />
          
        </Field>
        <Field label="Origin halt" htmlFor="r-origin">
          <Select id="r-origin" defaultValue={route?.originHaltId ?? 'H-001'}>
            {halts.map((h) =>
            <option key={h.id} value={h.id}>
                {h.name} · {h.district}
              </option>
            )}
          </Select>
        </Field>
        <Field label="Destination halt" htmlFor="r-dest">
          <Select id="r-dest" defaultValue={route?.destinationHaltId ?? 'H-007'}>
            {halts.map((h) =>
            <option key={h.id} value={h.id}>
                {h.name} · {h.district}
              </option>
            )}
          </Select>
        </Field>
        <Field
          label="Total distance (km)"
          htmlFor="r-distance"
          hint="Auto-computed from halt geometry, override if surveyed">
          
          <TextInput
            id="r-distance"
            type="number"
            step="0.1"
            defaultValue={route?.distanceKm ?? 0}
            className="tabular-nums" />
          
        </Field>
        <Field label="Estimated duration (mins)" htmlFor="r-duration">
          <TextInput
            id="r-duration"
            type="number"
            defaultValue={route?.durationMinutes ?? 0}
            className="tabular-nums" />
          
        </Field>
      </div>
      <div className="mt-4 rounded border border-[#93C5FD] bg-[#DBEAFE] px-3 py-2.5 text-xs text-[#1D4ED8] dark:border-blue-500/30 dark:bg-blue-500/10 dark:text-blue-300">
        Intermediate halts and their sequence are managed from the halt inspector after the
        route is saved.
      </div>
    </Modal>);

}