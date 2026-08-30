import React, { useEffect, useState } from 'react';
import { ArrowDownIcon, ArrowUpIcon, RadioIcon, XIcon } from 'lucide-react';
import { StatusBadge } from '../ui/StatusBadge';
import { Button } from '../ui/Button';
import { Trip, TripHaltLog } from '../../types/biz';
import { schedulesApi } from '../../services/api';
import { timeOnly } from '../../utils/format';

const SOURCE_TONE = {
  IOT_SENSOR: 'success',
  CONDUCTOR: 'info',
  ESTIMATED: 'warning',
} as const;

export interface HaltLogInspectorProps {
  trip?: Trip | null;
  onClose?: () => void;
}

export function HaltLogInspector({ trip, onClose }: HaltLogInspectorProps) {
  const [logs, setLogs] = useState<TripHaltLog[]>([]);

  useEffect(() => {
    if (!trip) return;
    schedulesApi.getTripHaltLogs(trip.tripRef).then((res) => {
      setLogs(Array.isArray(res) ? res.sort((a, b) => a.sequence - b.sequence) : []);
    });
  }, [trip]);

  if (!trip) return null;

  const occupancy = logs.length ? logs[logs.length - 1].occupancyAfter : trip.occupancy || 0;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm">
      <div className="w-full max-w-4xl rounded-lg border border-slate-200 bg-white p-6 shadow-pop dark:border-slate-700 dark:bg-slate-900">
        <div className="mb-4 flex items-center justify-between border-b border-slate-100 pb-3 dark:border-slate-800">
          <div>
            <p className="text-base font-semibold text-slate-900 dark:text-slate-100">
              Halt Telemetry & Passenger Logs — <span className="font-mono">{trip.tripRef}</span>
            </p>
            <p className="text-xs text-slate-500">
              Route {trip.routeNumber} ({trip.routeName}) · Bus {trip.registrationNo}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="rounded p-1 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800">
            <XIcon className="h-5 w-5" />
          </button>
        </div>

        <div className="mb-4 flex items-center gap-3">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300">
            <RadioIcon className="h-3.5 w-3.5 text-emerald-500" />
            Current occupancy:
            <span className="font-bold tabular-nums text-slate-900 dark:text-slate-100">
              {occupancy} / {trip.capacity || 50}
            </span>
          </span>
        </div>

        <div className="rr-scroll max-h-96 overflow-x-auto">
          {logs.length === 0 ? (
            <p className="py-8 text-center text-xs text-slate-400">
              No halt telemetry logs recorded yet for this trip.
            </p>
          ) : (
            <table className="w-full min-w-[720px] border-collapse text-left">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900/60">
                  {['Seq', 'Halt', 'Arrived', 'Departed', 'Boarded', 'Alighted', 'Occupancy', 'Source'].map(
                    (h) => (
                      <th
                        key={h}
                        className="whitespace-nowrap px-4 py-2.5 text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                        {h}
                      </th>
                    )
                  )}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {logs.map((log) => (
                  <tr key={log.id}>
                    <td className="px-4 py-2.5 font-mono text-xs tabular-nums text-slate-500">
                      {log.sequence}
                    </td>
                    <td className="px-4 py-2.5 text-xs font-semibold text-slate-800 dark:text-slate-200">
                      {log.haltName}
                    </td>
                    <td className="px-4 py-2.5 text-xs tabular-nums text-slate-600 dark:text-slate-400">
                      {timeOnly(log.arrivedAt)}
                    </td>
                    <td className="px-4 py-2.5 text-xs tabular-nums text-slate-600 dark:text-slate-400">
                      {timeOnly(log.departedAt)}
                    </td>
                    <td className="px-4 py-2.5 text-xs font-semibold tabular-nums text-emerald-600">
                      <span className="inline-flex items-center gap-0.5">
                        <ArrowUpIcon className="h-3 w-3" />+{log.boarded}
                      </span>
                    </td>
                    <td className="px-4 py-2.5 text-xs font-semibold tabular-nums text-amber-600">
                      <span className="inline-flex items-center gap-0.5">
                        <ArrowDownIcon className="h-3 w-3" />-{log.alighted}
                      </span>
                    </td>
                    <td className="px-4 py-2.5 text-xs font-bold tabular-nums text-slate-900 dark:text-slate-100">
                      {log.occupancyAfter}
                    </td>
                    <td className="px-4 py-2.5">
                      <StatusBadge
                        label={log.source}
                        tone={SOURCE_TONE[log.source] || 'neutral'}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        <div className="mt-4 flex justify-end">
          <Button onClick={onClose}>Close</Button>
        </div>
      </div>
    </div>
  );
}