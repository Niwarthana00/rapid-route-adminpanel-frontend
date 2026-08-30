import React from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { Panel } from '../ui/Panel';
import { TripRevenueFact, RevenueTrendPoint } from '../../types/fin';
import { lkr, num, pct } from '../../utils/format';
import { cn } from '../../utils/cn';

const AXIS = { fontSize: 11, fill: '#64748B' };

const DEFAULT_PAYMENT_MIX = [
  { method: 'MOBILE_WALLET', value: 34, color: '#2563EB' },
  { method: 'CASH', value: 26, color: '#0F172A' },
  { method: 'CARD', value: 21, color: '#64748B' },
  { method: 'ONLINE_BANKING', value: 12, color: '#93C5FD' },
  { method: 'KIOSK', value: 7, color: '#CBD5E1' },
];

const DEFAULT_HEATMAP = [
  { routeNumber: '138', slots: [42, 68, 94, 88, 61, 54, 72, 96, 81, 44] },
  { routeNumber: '154', slots: [38, 62, 89, 84, 57, 49, 66, 91, 77, 40] },
  { routeNumber: '100', slots: [31, 54, 78, 71, 48, 42, 58, 82, 69, 35] },
  { routeNumber: '001', slots: [64, 82, 96, 92, 88, 84, 90, 97, 86, 71] },
];

function ChartTooltip({
  active,
  payload,
  label,
  formatter,
}: {
  active?: boolean;
  payload?: { name?: string; value?: number | string; color?: string }[];
  label?: string | number;
  formatter?: (value: number) => string;
}) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded border border-slate-200 bg-white px-2.5 py-2 shadow-pop dark:border-slate-700 dark:bg-slate-900">
      <p className="text-xs font-semibold text-slate-900 dark:text-slate-100">{label}</p>
      {payload.map((entry) => (
        <p
          key={String(entry.name)}
          className="mt-0.5 text-xs tabular-nums text-slate-600 dark:text-slate-300">
          {entry.name}:{' '}
          <span className="font-semibold text-slate-900 dark:text-slate-100">
            {formatter && typeof entry.value === 'number'
              ? formatter(entry.value)
              : String(entry.value)}
          </span>
        </p>
      ))}
    </div>
  );
}

const heatCell = (value: number) => {
  if (value >= 90) return 'bg-blue-700 text-white';
  if (value >= 75) return 'bg-blue-600 text-white';
  if (value >= 60) return 'bg-blue-400 text-white';
  if (value >= 45) return 'bg-blue-200 text-blue-900';
  return 'bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-300';
};

const SLOT_LABELS = [
  '05',
  '07',
  '08',
  '09',
  '11',
  '13',
  '15',
  '17',
  '19',
  '21',
];

export interface RevenueAnalyticsProps {
  tripRevenue?: TripRevenueFact[];
  trends?: RevenueTrendPoint[];
}

export function RevenueAnalytics({
  tripRevenue = [],
  trends = [],
}: RevenueAnalyticsProps) {
  return (
    <div className="space-y-4">
      <div className="grid gap-4 xl:grid-cols-3">
        <Panel
          className="xl:col-span-2"
          title="Revenue by route"
          description="fin.fact_trip_revenue rolled up for the selected period.">
          <div className="h-[280px]">
            {tripRevenue.length === 0 ? (
              <div className="flex h-full items-center justify-center text-xs text-slate-400">
                No route revenue data recorded yet.
              </div>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={tripRevenue} margin={{ top: 8, right: 8, left: 8, bottom: 0 }}>
                  <CartesianGrid stroke="#E2E8F0" strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="routeNumber" tick={AXIS} axisLine={false} tickLine={false} />
                  <YAxis
                    tick={AXIS}
                    axisLine={false}
                    tickLine={false}
                    tickFormatter={(v: number) => `${(v / 1_000_000).toFixed(1)}M`}
                  />
                  <Tooltip
                    cursor={{ fill: 'rgba(37, 99, 235, 0.06)' }}
                    content={<ChartTooltip formatter={(v) => lkr(v)} />}
                  />
                  <Bar dataKey="revenueLkr" name="Revenue" fill="#2563EB" radius={[3, 3, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            )}
          </div>
        </Panel>

        <Panel
          title="Payment method mix"
          description="Share of settled transactions by channel.">
          <div className="h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={DEFAULT_PAYMENT_MIX}
                  dataKey="value"
                  nameKey="method"
                  innerRadius={62}
                  outerRadius={96}
                  paddingAngle={2}
                  stroke="none">
                  {DEFAULT_PAYMENT_MIX.map((entry) => (
                    <Cell key={entry.method} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip content={<ChartTooltip formatter={(v) => `${v}%`} />} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <ul className="mt-2 grid grid-cols-2 gap-1.5">
            {DEFAULT_PAYMENT_MIX.map((entry) => (
              <li
                key={entry.method}
                className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300">
                <span
                  className="h-2 w-2 rounded-full shrink-0"
                  style={{ backgroundColor: entry.color }}
                />
                <span className="truncate">{entry.method}</span>
                <span className="ml-auto font-semibold tabular-nums text-slate-900 dark:text-slate-100">
                  {entry.value}%
                </span>
              </li>
            ))}
          </ul>
        </Panel>
      </div>

      <div className="grid gap-4 xl:grid-cols-3">
        <Panel
          className="xl:col-span-2"
          title="7-day revenue trend"
          description="Gross fare collections and ticket volumes.">
          <div className="h-[280px]">
            {trends.length === 0 ? (
              <div className="flex h-full items-center justify-center text-xs text-slate-400">
                No revenue trends available for the current date range.
              </div>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={trends} margin={{ top: 8, right: 8, left: 8, bottom: 0 }}>
                  <CartesianGrid stroke="#E2E8F0" strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="label" tick={AXIS} axisLine={false} tickLine={false} />
                  <YAxis
                    tick={AXIS}
                    axisLine={false}
                    tickLine={false}
                    tickFormatter={(v: number) => `${(v / 1_000_000).toFixed(1)}M`}
                  />
                  <Tooltip content={<ChartTooltip formatter={(v) => lkr(v)} />} />
                  <Line
                    type="monotone"
                    dataKey="revenueLkr"
                    name="Revenue"
                    stroke="#2563EB"
                    strokeWidth={2.5}
                    dot={{ r: 3, fill: '#2563EB' }}
                  />
                </LineChart>
              </ResponsiveContainer>
            )}
          </div>
        </Panel>

        <Panel
          title="Departure load factor heatmap"
          description="Average passenger occupancy by route and dispatch slot.">
          <div className="overflow-x-auto">
            <table className="w-full text-center text-xs">
              <thead>
                <tr>
                  <th className="p-1 text-left font-semibold text-slate-500">Route</th>
                  {SLOT_LABELS.map((slot) => (
                    <th key={slot} className="p-1 font-semibold text-slate-500">
                      {slot}h
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {DEFAULT_HEATMAP.map((row) => (
                  <tr key={row.routeNumber}>
                    <td className="p-1 text-left font-semibold tabular-nums text-slate-900 dark:text-slate-100">
                      {row.routeNumber}
                    </td>
                    {row.slots.map((val, idx) => (
                      <td key={idx} className="p-0.5">
                        <span
                          className={cn(
                            'block rounded py-1 font-semibold tabular-nums',
                            heatCell(val)
                          )}
                          title={`${val}% occupancy`}>
                          {val}
                        </span>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-3 flex items-center justify-between text-[11px] text-slate-500">
            <span>&lt;45% Light</span>
            <span>60% Balanced</span>
            <span>&gt;90% Overcrowded</span>
          </div>
        </Panel>
      </div>
    </div>
  );
}