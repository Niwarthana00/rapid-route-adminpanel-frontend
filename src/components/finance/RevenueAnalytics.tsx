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
  YAxis } from
'recharts';
import { Panel } from '../ui/Panel';
import {
  occupancyHeatmap,
  paymentMix,
  revenueTrend,
  tripRevenue } from
'../../data/finance';
import { lkr, num, pct } from '../../utils/format';
import { cn } from '../../utils/cn';

const AXIS = { fontSize: 11, fill: '#64748B' };

function ChartTooltip({
  active,
  payload,
  label,
  formatter





}: {active?: boolean;payload?: {name?: string;value?: number | string;color?: string;}[];label?: string | number;formatter?: (value: number) => string;}) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded border border-slate-200 bg-white px-2.5 py-2 shadow-pop dark:border-slate-700 dark:bg-slate-900">
      <p className="text-xs font-semibold text-slate-900 dark:text-slate-100">{label}</p>
      {payload.map((entry) =>
      <p
        key={String(entry.name)}
        className="mt-0.5 text-xs tabular-nums text-slate-600 dark:text-slate-300">
        
          {entry.name}:{' '}
          <span className="font-semibold text-slate-900 dark:text-slate-100">
            {formatter && typeof entry.value === 'number' ?
          formatter(entry.value) :
          String(entry.value)}
          </span>
        </p>
      )}
    </div>);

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
'21'];


export function RevenueAnalytics() {
  return (
    <div className="space-y-4">
      <div className="grid gap-4 xl:grid-cols-3">
        <Panel
          className="xl:col-span-2"
          title="Revenue by route"
          description="fin.fact_trip_revenue rolled up for the selected period.">
          
          <div className="h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={tripRevenue} margin={{ top: 8, right: 8, left: 8, bottom: 0 }}>
                <CartesianGrid stroke="#E2E8F0" strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="routeNumber" tick={AXIS} axisLine={false} tickLine={false} />
                <YAxis
                  tick={AXIS}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(v: number) => `${(v / 1_000_000).toFixed(1)}M`} />
                
                <Tooltip
                  cursor={{ fill: 'rgba(37, 99, 235, 0.06)' }}
                  content={
                  <ChartTooltip formatter={(v) => lkr(v)} />
                  } />
                
                <Bar dataKey="revenueLkr" name="Revenue" fill="#2563EB" radius={[3, 3, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Panel>

        <Panel
          title="Payment method mix"
          description="Share of settled transactions by channel.">
          
          <div className="h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={paymentMix}
                  dataKey="value"
                  nameKey="method"
                  innerRadius={62}
                  outerRadius={96}
                  paddingAngle={2}
                  stroke="none">
                  
                  {paymentMix.map((entry) =>
                  <Cell key={entry.method} fill={entry.color} />
                  )}
                </Pie>
                <Tooltip content={<ChartTooltip formatter={(v) => `${v}%`} />} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <ul className="mt-2 grid grid-cols-2 gap-1.5">
            {paymentMix.map((entry) =>
            <li
              key={entry.method}
              className="flex items-center gap-1.5 text-[11px] text-slate-600 dark:text-slate-300">
              
                <span
                className="h-2.5 w-2.5 rounded-sm"
                style={{ backgroundColor: entry.color }} />
              
                {entry.method.replace('_', ' ')}
                <span className="ml-auto font-semibold tabular-nums">{entry.value}%</span>
              </li>
            )}
          </ul>
        </Panel>
      </div>

      <div className="grid gap-4 xl:grid-cols-2">
        <Panel
          title="Daily revenue & ridership"
          description="Gross ticket revenue against passengers carried.">
          
          <div className="h-[260px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={revenueTrend} margin={{ top: 8, right: 8, left: 8, bottom: 0 }}>
                <CartesianGrid stroke="#E2E8F0" strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="label" tick={AXIS} axisLine={false} tickLine={false} />
                <YAxis
                  yAxisId="left"
                  tick={AXIS}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(v: number) => `${(v / 1000).toFixed(0)}K`} />
                
                <YAxis
                  yAxisId="right"
                  orientation="right"
                  tick={AXIS}
                  axisLine={false}
                  tickLine={false} />
                
                <Tooltip content={<ChartTooltip formatter={(v) => num(v)} />} />
                <Line
                  yAxisId="left"
                  type="monotone"
                  dataKey="revenueLkr"
                  name="Revenue (LKR)"
                  stroke="#2563EB"
                  strokeWidth={2}
                  dot={{ r: 3, fill: '#2563EB' }} />
                
                <Line
                  yAxisId="right"
                  type="monotone"
                  dataKey="passengers"
                  name="Passengers"
                  stroke="#0F172A"
                  strokeWidth={2}
                  strokeDasharray="4 3"
                  dot={false} />
                
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Panel>

        <Panel
          title="Occupancy rate heatmap"
          description="Average seat occupancy by route and departure hour.">
          
          <div className="rr-scroll overflow-x-auto">
            <table className="w-full min-w-[520px] border-separate border-spacing-1">
              <thead>
                <tr>
                  <th className="text-left text-[10px] font-semibold uppercase tracking-wide text-slate-500">
                    Route
                  </th>
                  {SLOT_LABELS.map((slot) =>
                  <th
                    key={slot}
                    className="text-center text-[10px] font-semibold tabular-nums text-slate-500">
                    
                      {slot}:00
                    </th>
                  )}
                </tr>
              </thead>
              <tbody>
                {occupancyHeatmap.map((row) =>
                <tr key={row.route}>
                    <td className="pr-2 text-xs font-semibold tabular-nums text-slate-700 dark:text-slate-300">
                      {row.route}
                    </td>
                    {row.slots.map((value, idx) =>
                  <td key={idx}>
                        <div
                      className={cn(
                        'flex h-8 items-center justify-center rounded text-[10px] font-semibold tabular-nums',
                        heatCell(value)
                      )}
                      title={`Route ${row.route} at ${SLOT_LABELS[idx]}:00 — ${pct(value, 0)} occupancy`}>
                      
                          {value}
                        </div>
                      </td>
                  )}
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          <div className="mt-3 flex items-center gap-2 text-[11px] text-slate-500 dark:text-slate-400">
            Low
            {[30, 50, 65, 80, 95].map((v) =>
            <span key={v} className={cn('h-3 w-6 rounded', heatCell(v))} />
            )}
            High
          </div>
        </Panel>
      </div>
    </div>);

}