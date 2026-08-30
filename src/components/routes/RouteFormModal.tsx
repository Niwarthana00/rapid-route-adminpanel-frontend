import React, { useEffect, useState } from 'react';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { Field, Select, TextInput } from '../ui/Field';
import { Halt, TransitRoute } from '../../types/core';

export interface RouteFormModalProps {
  open: boolean;
  onClose: () => void;
  initial?: TransitRoute | null;
  route?: TransitRoute | null;
  halts?: Halt[];
  onSave?: (route: Partial<TransitRoute>) => void;
}

export function RouteFormModal({
  open,
  onClose,
  initial,
  route,
  halts = [],
  onSave,
}: RouteFormModalProps) {
  const target = initial || route;
  const editing = Boolean(target);

  const [routeNumber, setRouteNumber] = useState('');
  const [name, setName] = useState('');
  const [originHaltId, setOriginHaltId] = useState('');
  const [destinationHaltId, setDestinationHaltId] = useState('');
  const [distanceKm, setDistanceKm] = useState(20);
  const [durationMinutes, setDurationMinutes] = useState(60);

  useEffect(() => {
    if (open) {
      setRouteNumber(target?.routeNumber ?? '');
      setName(target?.name ?? '');
      setOriginHaltId(target?.originHaltId ?? (halts[0]?.id || ''));
      setDestinationHaltId(target?.destinationHaltId ?? (halts[1]?.id || ''));
      setDistanceKm(target?.distanceKm ?? 20);
      setDurationMinutes(target?.durationMinutes ?? 60);
    }
  }, [open, target, halts]);

  const handleSave = () => {
    const orig = halts.find((h) => h.id === originHaltId);
    const dest = halts.find((h) => h.id === destinationHaltId);

    if (onSave) {
      onSave({
        routeNumber,
        name,
        originHaltId,
        originHaltName: orig?.name || '',
        destinationHaltId,
        destinationHaltName: dest?.name || '',
        distanceKm: Number(distanceKm) || 0,
        durationMinutes: Number(durationMinutes) || 0,
        isActive: target?.isActive ?? true,
      });
    }
    onClose();
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      size="lg"
      title={editing ? `Edit route ${target?.routeNumber}` : 'Create route'}
      description="Routes write to core.routes; halt sequences are stored in core.route_halts."
      footer={
        <>
          <Button onClick={onClose}>Cancel</Button>
          <Button variant="primary" onClick={handleSave}>
            {editing ? 'Save route' : 'Create route'}
          </Button>
        </>
      }>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Route number" htmlFor="r-number">
          <TextInput
            id="r-number"
            value={routeNumber}
            onChange={(e) => setRouteNumber(e.target.value)}
            placeholder="e.g. 138"
            className="tabular-nums"
          />
        </Field>
        <Field label="Route name" htmlFor="r-name">
          <TextInput
            id="r-name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Pettah - Maharagama / Kottawa"
          />
        </Field>
        <Field label="Origin halt" htmlFor="r-origin">
          <Select
            id="r-origin"
            value={originHaltId}
            onChange={(e) => setOriginHaltId(e.target.value)}>
            {halts.map((h) => (
              <option key={h.id} value={h.id}>
                {h.name} · {h.district}
              </option>
            ))}
          </Select>
        </Field>
        <Field label="Destination halt" htmlFor="r-dest">
          <Select
            id="r-dest"
            value={destinationHaltId}
            onChange={(e) => setDestinationHaltId(e.target.value)}>
            {halts.map((h) => (
              <option key={h.id} value={h.id}>
                {h.name} · {h.district}
              </option>
            ))}
          </Select>
        </Field>
        <Field label="Distance (km)" htmlFor="r-dist">
          <TextInput
            id="r-dist"
            type="number"
            value={distanceKm}
            onChange={(e) => setDistanceKm(Number(e.target.value))}
            className="tabular-nums"
          />
        </Field>
        <Field label="Estimated run time (mins)" htmlFor="r-time">
          <TextInput
            id="r-time"
            type="number"
            value={durationMinutes}
            onChange={(e) => setDurationMinutes(Number(e.target.value))}
            className="tabular-nums"
          />
        </Field>
      </div>
    </Modal>
  );
}