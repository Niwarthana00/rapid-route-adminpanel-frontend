import React from 'react';
import { ArrowDownIcon, ArrowUpIcon, RadioIcon } from 'lucide-react';
import { StatusBadge } from '../ui/StatusBadge';
import { Select } from '../ui/Field';
import { tripHaltLogs } from '../../data/schedules';
import { timeOnly } from '../../utils/format';

const SOURCE_TONE = {
  IOT_SENSOR: 'success',
  CONDUCTOR: 'info',
  ESTIMATED: 'warning'
} as const;

export function HaltLogInspector() {
  const tripRefs = Array.from(new Set(tripHaltLogs.map((l) => l.tripRef)));
  const [tripRef, setTripRef] = React.useState(tripRefs[0]);
  const logs = tripHaltLogs.
  filter((l) => l.tripRef === tripRef).
  sort((a, b) => a.sequence - b.sequence);
  const occupancy = logs.length ? logs[logs.length - 1].occupancyAfter : 0;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-3">
        <Select
          aria-label="Trip selector"
          value={tripRef}
          onChange={(e) => setTripRef(e.target.value)}
          className="w-[240px] font-mono text-xs">
          
          {tripRefs.map((ref) =>
          <option key={ref} value={ref}>
              {ref}
            </option>
          )}
        </Select>
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300">
          <RadioIcon className="h-3.5 w-3.5 text-emerald-500" />
          Current occupancy
          <span className="tabular-nums text-slate-900 dark:text-slate-100">
            {occupancy}
          </span>
        </span>
      </div>

      <div className="rr-scroll overflow-x-auto">
        <table className="w-full min-w-[720px] border-collapse text-left">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900/60">
              {['Seq', 'Halt', 'Arrived', 'Departed', 'Boarded', 'Alighted', 'Occupancy', 'Source'].map(
                (h) =>
                <th
                  key={h}
                  className="whitespace-nowrap px-4 py-2.5 text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                  
                    {h}
                  </th>

              )}
            </tr>
          </thead>
          <tbody>
            {logs.map((log) =>
            <tr
              key={log.id}
              className="border-b border-slate-100 last:border-0 dark:border-slate-800/70">
              
                <td className="px-4 py-3 text-sm font-semibold tabular-nums text-slate-500">
                  {log.sequence}
                </td>
                <td className="px-4 py-3 text-sm font-medium text-slate-900 dark:text-slate-100">
                  {log.haltName}
                </td>
                <td className="px-4 py-3 text-sm tabular-nums text-slate-600 dark:text-slate-400">
                  {timeOnly(log.arrivedAt)}
                </td>
                <td className="px-4 py-3 text-sm tabular-nums text-slate-600 dark:text-slate-400">
                  {timeOnly(log.departedAt)}
                </td>
                <td className="px-4 py-3 text-sm">
                  <span className="inline-flex items-center gap-1 font-semibold tabular-nums text-emerald-700 dark:text-emerald-400">
                    <ArrowUpIcon className="h-3.5 w-3.5" />
                    {log.boarded}
                  </span>
                </td>
                <td className="px-4 py-3 text-sm">
                  <span className="inline-flex items-center gap-1 font-semibold tabular-nums text-slate-600 dark:text-slate-400">
                    <ArrowDownIcon className="h-3.5 w-3.5" />
                    {log.alighted}
                  </span>
                </td>
                <td className="px-4 py-3 text-sm font-semibold tabular-nums text-slate-900 dark:text-slate-100">
                  {log.occupancyAfter}
                </td>
                <td className="px-4 py-3">
                  <StatusBadge label={log.source} tone={SOURCE_TONE[log.source]} />
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>);

}