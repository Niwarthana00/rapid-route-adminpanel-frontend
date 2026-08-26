import React from 'react';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { StatusBadge } from '../ui/StatusBadge';
import { AuditLog } from '../../types/system';
import { dateTime } from '../../utils/format';
import { cn } from '../../utils/cn';

type Values = Record<string, string | number | boolean | null> | null;

function DiffColumn({
  title,
  values,
  compare,
  tone





}: {title: string;values: Values;compare: Values;tone: 'old' | 'new';}) {
  const keys = Array.from(
    new Set([...Object.keys(values ?? {}), ...Object.keys(compare ?? {})])
  );

  return (
    <div className="min-w-0">
      <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
        {title}
      </p>
      {values === null ?
      <p className="rounded border border-dashed border-slate-300 px-3 py-6 text-center text-xs text-slate-500 dark:border-slate-700">
          No record {tone === 'old' ? 'before this action' : 'after this action'}
        </p> :

      <div className="overflow-hidden rounded border border-slate-200 dark:border-slate-800">
          {keys.map((key) => {
          const value = values[key];
          const other = compare?.[key];
          const changed = JSON.stringify(value) !== JSON.stringify(other);
          return (
            <div
              key={key}
              className={cn(
                'flex items-start justify-between gap-3 border-b border-slate-100 px-3 py-2 font-mono text-xs last:border-0 dark:border-slate-800/70',
                changed && tone === 'old' &&
                'bg-[#FEE2E2] dark:bg-red-500/10',
                changed && tone === 'new' &&
                'bg-[#DCFCE7] dark:bg-emerald-500/10'
              )}>
              
                <span className="shrink-0 text-slate-500">{key}</span>
                <span
                className={cn(
                  'break-all text-right tabular-nums',
                  changed ?
                  tone === 'old' ?
                  'font-semibold text-[#B91C1C] dark:text-red-300' :
                  'font-semibold text-[#15803D] dark:text-emerald-300' :
                  'text-slate-700 dark:text-slate-300'
                )}>
                
                  {value === null ? 'null' : String(value)}
                </span>
              </div>);

        })}
        </div>
      }
    </div>);

}

export function AuditDiffModal({
  log,
  onClose



}: {log: AuditLog | null;onClose: () => void;}) {
  if (!log) return null;

  return (
    <Modal
      open
      onClose={onClose}
      size="xl"
      title={`${log.tableName} · ${log.action}`}
      description={`${log.id} · record ${log.recordRef} · immutable entry in system.audit_logs`}
      footer={<Button onClick={onClose}>Close</Button>}>
      
      <div className="space-y-4">
        <dl className="grid gap-3 sm:grid-cols-4">
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Timestamp
            </dt>
            <dd className="mt-0.5 text-sm tabular-nums text-slate-800 dark:text-slate-200">
              {dateTime(log.loggedAt)}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Action
            </dt>
            <dd className="mt-1">
              <StatusBadge label={log.action} />
            </dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Performed by
            </dt>
            <dd className="mt-0.5 truncate text-sm text-slate-800 dark:text-slate-200">
              {log.performedBy}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              IP address
            </dt>
            <dd className="mt-0.5 font-mono text-sm tabular-nums text-slate-800 dark:text-slate-200">
              {log.ipAddress}
            </dd>
          </div>
        </dl>
        <div className="grid gap-4 lg:grid-cols-2">
          <DiffColumn
            title="old_values"
            values={log.oldValues}
            compare={log.newValues}
            tone="old" />
          
          <DiffColumn
            title="new_values"
            values={log.newValues}
            compare={log.oldValues}
            tone="new" />
          
        </div>
      </div>
    </Modal>);

}