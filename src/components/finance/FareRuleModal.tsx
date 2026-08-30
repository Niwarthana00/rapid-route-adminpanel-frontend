import React, { useEffect, useState } from 'react';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { Field, Select, TextInput } from '../ui/Field';
import { Switch } from '../ui/Switch';
import { TransitRoute, Halt } from '../../types/core';
import { FareRule } from '../../types/fin';
import { lkr } from '../../utils/format';

export interface FareRuleModalProps {
  open: boolean;
  onClose: () => void;
  initial?: FareRule | null;
  rule?: FareRule | null;
  routes?: TransitRoute[];
  halts?: Halt[];
  onSave?: (rule: Partial<FareRule>) => void;
}

export function FareRuleModal({
  open,
  onClose,
  initial,
  rule,
  routes = [],
  halts = [],
  onSave,
}: FareRuleModalProps) {
  const target = initial || rule;
  const [routeId, setRouteId] = useState('');
  const [fromHalt, setFromHalt] = useState('');
  const [toHalt, setToHalt] = useState('');
  const [acSurcharge, setAcSurcharge] = useState(true);
  const [base, setBase] = useState(60);
  const [perKm, setPerKm] = useState(7.5);
  const [distance, setDistance] = useState(10);
  const [surcharge, setSurcharge] = useState(35);
  const [effectiveFrom, setEffectiveFrom] = useState(new Date().toISOString().split('T')[0]);
  const [effectiveTo, setEffectiveTo] = useState('');

  useEffect(() => {
    if (open) {
      setRouteId(target?.routeId ?? routes[0]?.id ?? '');
      setFromHalt(target?.fromHalt ?? halts[0]?.name ?? '');
      setToHalt(target?.toHalt ?? halts[1]?.name ?? '');
      setAcSurcharge(target?.acSurcharge ?? true);
      setBase(target?.baseFareLkr ?? 60);
      setPerKm(target?.perKmRateLkr ?? 7.5);
      setDistance(target?.distanceKm ?? 10);
      setSurcharge(target?.acSurchargeLkr ?? 35);
      setEffectiveFrom(target?.effectiveFrom ?? new Date().toISOString().split('T')[0]);
      setEffectiveTo(target?.effectiveTo ?? '');
    }
  }, [open, target, routes, halts]);

  const computed = base + perKm * distance + (acSurcharge ? surcharge : 0);

  const handleSave = () => {
    const r = routes.find((rt) => rt.id === routeId);
    if (onSave) {
      onSave({
        routeId,
        routeNumber: r?.routeNumber || '000',
        fromHalt,
        toHalt,
        distanceKm: Number(distance) || 0,
        baseFareLkr: Number(base) || 0,
        perKmRateLkr: Number(perKm) || 0,
        acSurcharge,
        acSurchargeLkr: acSurcharge ? Number(surcharge) || 0 : 0,
        effectiveFrom,
        effectiveTo: effectiveTo || null,
        isActive: true,
      });
    }
    onClose();
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      size="lg"
      title={target ? `Update fare rule ${target.id}` : 'Add fare rule'}
      description="Halt-to-halt pricing in fin.fare_rules. Effective dates keep historic fares auditable."
      footer={
        <>
          <Button onClick={onClose}>Cancel</Button>
          <Button variant="primary" onClick={handleSave}>
            {target ? 'Update fare rule' : 'Add fare rule'}
          </Button>
        </>
      }>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Route" htmlFor="f-route" className="sm:col-span-2">
          <Select
            id="f-route"
            value={routeId}
            onChange={(e) => setRouteId(e.target.value)}>
            {routes.map((r) => (
              <option key={r.id} value={r.id}>
                {r.routeNumber} — {r.name}
              </option>
            ))}
          </Select>
        </Field>
        <Field label="From halt" htmlFor="f-from">
          <TextInput
            id="f-from"
            value={fromHalt}
            onChange={(e) => setFromHalt(e.target.value)}
            placeholder="Origin halt name"
          />
        </Field>
        <Field label="To halt" htmlFor="f-to">
          <TextInput
            id="f-to"
            value={toHalt}
            onChange={(e) => setToHalt(e.target.value)}
            placeholder="Destination halt name"
          />
        </Field>
        <Field label="Distance (km)" htmlFor="f-dist">
          <TextInput
            id="f-dist"
            type="number"
            value={distance}
            onChange={(e) => setDistance(Number(e.target.value))}
            className="tabular-nums"
          />
        </Field>
        <Field label="Base fare (LKR)" htmlFor="f-base">
          <TextInput
            id="f-base"
            type="number"
            value={base}
            onChange={(e) => setBase(Number(e.target.value))}
            className="tabular-nums"
          />
        </Field>
        <Field label="Per-km rate (LKR)" htmlFor="f-perkm">
          <TextInput
            id="f-perkm"
            type="number"
            step="0.1"
            value={perKm}
            onChange={(e) => setPerKm(Number(e.target.value))}
            className="tabular-nums"
          />
        </Field>
        <Field label="AC surcharge (LKR)" htmlFor="f-ac-amt">
          <TextInput
            id="f-ac-amt"
            type="number"
            disabled={!acSurcharge}
            value={surcharge}
            onChange={(e) => setSurcharge(Number(e.target.value))}
            className="tabular-nums"
          />
        </Field>
        <Field label="Effective from" htmlFor="f-from-dt">
          <TextInput
            id="f-from-dt"
            type="date"
            value={effectiveFrom}
            onChange={(e) => setEffectiveFrom(e.target.value)}
          />
        </Field>
        <Field label="Effective to" htmlFor="f-to-dt" hint="Leave blank for ongoing">
          <TextInput
            id="f-to-dt"
            type="date"
            value={effectiveTo}
            onChange={(e) => setEffectiveTo(e.target.value)}
          />
        </Field>
        <div className="flex items-center justify-between rounded border border-slate-200 p-3 dark:border-slate-800 sm:col-span-2">
          <div>
            <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              Apply AC service surcharge
            </p>
            <p className="text-xs text-slate-500">
              Automatically billed on AC-designated vehicles.
            </p>
          </div>
          <Switch
            checked={acSurcharge}
            onChange={setAcSurcharge}
            aria-label="Apply AC surcharge"
          />
        </div>
        <div className="rounded border border-blue-200 bg-blue-50/60 p-3 dark:border-blue-500/30 dark:bg-blue-500/10 sm:col-span-2">
          <div className="flex items-baseline justify-between">
            <span className="text-xs font-semibold text-blue-900 dark:text-blue-200">
              Computed standard fare
            </span>
            <span className="text-lg font-semibold tabular-nums text-blue-900 dark:text-blue-100">
              {lkr(computed)}
            </span>
          </div>
          <p className="mt-1 text-[11px] text-blue-700 dark:text-blue-300">
            Base ({lkr(base)}) + Distance ({distance} km × {lkr(perKm)}/km)
            {acSurcharge ? ` + AC Surcharge (${lkr(surcharge)})` : ''}
          </p>
        </div>
      </div>
    </Modal>
  );
}