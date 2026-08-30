import React from 'react';
import { Vehicle, VehicleDocType } from '../../types/core';
import { daysUntil, shortDate } from '../../utils/format';
import { cn } from '../../utils/cn';

const DEFAULT_DOC_TYPES: VehicleDocType[] = [
  'REVENUE_LICENSE',
  'INSURANCE',
  'FITNESS',
  'EMISSION',
  'ROUTE_PERMIT',
];

const cellClass = (days: number) => {
  if (days < 0)
    return 'border-[#FCA5A5] bg-[#FEE2E2] text-[#B91C1C] dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-300';
  if (days <= 30)
    return 'border-[#FDE68A] bg-[#FEF3C7] text-[#B45309] dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-300';
  if (days <= 90)
    return 'border-[#93C5FD] bg-[#DBEAFE] text-[#1D4ED8] dark:border-blue-500/30 dark:bg-blue-500/10 dark:text-blue-300';
  return 'border-[#86EFAC] bg-[#DCFCE7] text-[#15803D] dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-300';
};

export interface ComplianceMatrixProps {
  vehicles?: Vehicle[];
  docTypes?: VehicleDocType[];
}

export function ComplianceMatrix({
  vehicles = [],
  docTypes = DEFAULT_DOC_TYPES,
}: ComplianceMatrixProps) {
  if (vehicles.length === 0) {
    return (
      <div className="p-8 text-center text-sm text-slate-500">
        No vehicles registered in inventory.
      </div>
    );
  }

  return (
    <div className="rr-scroll overflow-x-auto">
      <table className="w-full min-w-[880px] border-collapse text-left">
        <thead>
          <tr className="border-b border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900/60">
            <th className="px-4 py-2.5 text-[11px] font-semibold uppercase tracking-wide text-slate-500">
              Vehicle
            </th>
            {docTypes.map((doc) => (
              <th
                key={doc}
                className="px-4 py-2.5 text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                {doc.replace(/_/g, ' ')}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {vehicles.map((v) => (
            <tr
              key={v.id}
              className="border-b border-slate-100 last:border-0 dark:border-slate-800/70">
              <td className="px-4 py-3">
                <p className="text-sm font-semibold tabular-nums text-slate-900 dark:text-slate-100">
                  {v.registrationNo}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">{v.depot}</p>
              </td>
              {docTypes.map((doc) => {
                const expiry = v.compliance ? v.compliance[doc] : undefined;
                const days = daysUntil(expiry);
                return (
                  <td key={doc} className="px-4 py-3">
                    {expiry ? (
                      <span
                        className={cn(
                          'inline-flex flex-col rounded border px-2 py-1 text-xs tabular-nums',
                          cellClass(days)
                        )}>
                        <span className="font-semibold">{shortDate(expiry)}</span>
                        <span className="text-[10px] opacity-80">
                          {days < 0
                            ? `${Math.abs(days)}d expired`
                            : days === 0
                            ? 'Expires today'
                            : `${days}d left`}
                        </span>
                      </span>
                    ) : (
                      <span className="text-xs text-slate-400">N/A</span>
                    )}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}