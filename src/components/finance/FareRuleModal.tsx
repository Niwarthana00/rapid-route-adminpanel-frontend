import React, { useState } from 'react';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { Field, Select, TextInput } from '../ui/Field';
import { Switch } from '../ui/Switch';
import { halts, routes } from '../../data/routes';
import { FareRule } from '../../types/fin';
import { lkr } from '../../utils/format';

interface FareRuleModalProps {
  open: boolean;
  onClose: () => void;
  rule: FareRule | null;
}

export function FareRuleModal({ open, onClose, rule }: FareRuleModalProps) {
  const [acSurcharge, setAcSurcharge] = useState(rule?.acSurcharge ?? true);
  const [base, setBase] = useState(rule?.baseFareLkr ?? 60);
  const [perKm, setPerKm] = useState(rule?.perKmRateLkr ?? 7.5);
  const [distance, setDistance] = useState(rule?.distanceKm ?? 10);
  const [surcharge, setSurcharge] = useState(rule?.acSurchargeLkr ?? 35);

  const computed = base + perKm * distance + (acSurcharge ? surcharge : 0);

  return (
    <Modal
      open={open}
      onClose={onClose}
      size="lg"
      title={rule ? `Update fare rule ${rule.id}` : 'Add fare rule'}
      description="Halt-to-halt pricing in fin.fare_rules. Effective dates keep historic fares auditable."
      footer={
      <>
          <Button onClick={onClose}>Cancel</Button>
          <Button variant="primary" onClick={onClose}>
            {rule ? 'Update fare rule' : 'Add fare rule'}
          </Button>
        </>
      }>
      
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Route" htmlFor="f-route" className="sm:col-span-2">
          <Select id="f-route" defaultValue={rule?.routeId ?? 'R-138'}>
            {routes.map((r) =>
            <option key={r.id} value={r.id}>
                {r.routeNumber} — {r.name}
              </option>
            )}
          </Select>
        </Field>
        <Field label="From halt" htmlFor="f-from">
          <Select id="f-from" defaultValue={rule?.fromHalt ?? halts[0].name}>
            {halts.map((h) =>
            <option key={h.id} value={h.name}>
                {h.name}
              </option>
            )}
          </Select>
        </Field>
        <Field label="To halt" htmlFor="f-to">
          <Select id="f-to" defaultValue={rule?.toHalt ?? halts[4].name}>
            {halts.map((h) =>
            <option key={h.id} value={h.name}>
                {h.name}
              </option>
            )}
          </Select>
        </Field>
        <Field label="Distance (km)" htmlFor="f-distance">
          <TextInput
            id="f-distance"
            type="number"
            step="0.1"
            value={distance}
            onChange={(e) => setDistance(Number(e.target.value))}
            className="tabular-nums" />
          
        </Field>
        <Field label="Base fare (LKR)" htmlFor="f-base">
          <TextInput
            id="f-base"
            type="number"
            value={base}
            onChange={(e) => setBase(Number(e.target.value))}
            className="tabular-nums" />
          
        </Field>
        <Field label="Per-km rate (LKR)" htmlFor="f-perkm">
          <TextInput
            id="f-perkm"
            type="number"
            step="0.1"
            value={perKm}
            onChange={(e) => setPerKm(Number(e.target.value))}
            className="tabular-nums" />
          
        </Field>
        <Field label="AC surcharge (LKR)" htmlFor="f-sur">
          <TextInput
            id="f-sur"
            type="number"
            value={surcharge}
            disabled={!acSurcharge}
            onChange={(e) => setSurcharge(Number(e.target.value))}
            className="tabular-nums" />
          
        </Field>
        <Field label="Effective from" htmlFor="f-eff-from">
          <TextInput
            id="f-eff-from"
            type="date"
            defaultValue={rule?.effectiveFrom ?? '2026-09-01'} />
          
        </Field>
        <Field label="Effective to" htmlFor="f-eff-to" hint="Blank keeps the rule open-ended">
          <TextInput id="f-eff-to" type="date" defaultValue={rule?.effectiveTo ?? ''} />
        </Field>
        <div className="flex items-center justify-between rounded border border-slate-200 px-3 py-2.5 dark:border-slate-700 sm:col-span-2">
          <div>
            <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
              Apply AC surcharge
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Charged only when the assigned vehicle is air-conditioned.
            </p>
          </div>
          <Switch
            checked={acSurcharge}
            onChange={setAcSurcharge}
            label="Apply AC surcharge" />
          
        </div>
        <div className="rounded border border-[#93C5FD] bg-[#DBEAFE] px-3 py-2.5 text-sm text-[#1D4ED8] dark:border-blue-500/30 dark:bg-blue-500/10 dark:text-blue-300 sm:col-span-2">
          Computed AC fare{' '}
          <span className="font-semibold tabular-nums">{lkr(computed)}</span> · base +
          (rate × distance)
          {acSurcharge ? ' + surcharge' : ''}
        </div>
      </div>
    </Modal>);

}