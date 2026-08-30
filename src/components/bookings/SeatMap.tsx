import React, { useState } from 'react';
import { AccessibilityIcon, LifeBuoyIcon } from 'lucide-react';
import { Seat, SeatType } from '../../types/biz';
import { pct } from '../../utils/format';
import { cn } from '../../utils/cn';

const TYPE_LABEL: Record<SeatType, string> = {
  STANDARD: 'Standard',
  PREMIUM: 'Premium',
  DISABLED: 'Accessible',
  FRONT_ROW: 'Front row',
};

const availableClass: Record<SeatType, string> = {
  STANDARD:
    'border-slate-200 bg-white text-slate-600 hover:border-blue-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300',
  PREMIUM:
    'border-[#93C5FD] bg-[#DBEAFE] text-[#1D4ED8] hover:border-blue-600 dark:border-blue-500/30 dark:bg-blue-500/10 dark:text-blue-300',
  DISABLED:
    'border-[#FDE68A] bg-[#FEF3C7] text-[#B45309] hover:border-amber-500 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-300',
  FRONT_ROW:
    'border-slate-300 bg-slate-100 text-slate-700 hover:border-blue-600 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200',
};

export interface SeatMapProps {
  seats?: Seat[];
}

export function SeatMap({ seats = [] }: SeatMapProps) {
  const [selected, setSelected] = useState<Seat | null>(null);
  const rows = Array.from({ length: Math.ceil(seats.length / 4) }, (_, i) =>
    seats.slice(i * 4, i * 4 + 4)
  );
  const booked = seats.filter((s) => s.booked).length;

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,300px)_1fr]">
      <div>
        <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900/50">
          <div className="mb-3 flex items-center justify-between border-b border-dashed border-slate-300 pb-3 dark:border-slate-700">
            <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Front
            </span>
            <LifeBuoyIcon className="h-5 w-5 text-slate-400" />
          </div>
          <div className="space-y-1.5">
            {rows.map((row, idx) => (
              <div key={idx} className="flex items-center gap-1.5">
                <span className="w-5 text-right text-[10px] font-semibold tabular-nums text-slate-400">
                  {idx + 1}
                </span>
                {row.map((seat, seatIdx) => (
                  <React.Fragment key={seat.seatNo}>
                    {seatIdx === 2 && <span className="w-4" aria-hidden="true" />}
                    <button
                      type="button"
                      onClick={() => setSelected(seat)}
                      aria-label={`Seat ${seat.seatNo}, ${TYPE_LABEL[seat.type]}, ${
                        seat.booked ? 'booked' : 'available'
                      }`}
                      aria-pressed={selected?.seatNo === seat.seatNo}
                      className={cn(
                        'flex h-8 flex-1 items-center justify-center rounded border text-[10px] font-semibold tabular-nums transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600',
                        seat.booked
                          ? 'border-slate-900 bg-slate-900 text-white dark:border-slate-600 dark:bg-slate-700'
                          : availableClass[seat.type],
                        selected?.seatNo === seat.seatNo && 'ring-2 ring-blue-600'
                      )}>
                      {seat.type === 'DISABLED' && !seat.booked ? (
                        <AccessibilityIcon className="h-3.5 w-3.5" />
                      ) : (
                        seat.seatNo
                      )}
                    </button>
                  </React.Fragment>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <div className="grid gap-3 sm:grid-cols-3">
          <div className="rounded border border-slate-200 p-3 dark:border-slate-800">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Seats booked
            </p>
            <p className="mt-1 text-2xl font-semibold tabular-nums text-slate-900 dark:text-slate-50">
              {booked}
              <span className="text-sm font-medium text-slate-400"> / {seats.length}</span>
            </p>
          </div>
          <div className="rounded border border-slate-200 p-3 dark:border-slate-800">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Load factor
            </p>
            <p className="mt-1 text-2xl font-semibold tabular-nums text-slate-900 dark:text-slate-50">
              {pct(seats.length > 0 ? (booked / seats.length) * 100 : 0, 0)}
            </p>
          </div>
          <div className="rounded border border-slate-200 p-3 dark:border-slate-800">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Available
            </p>
            <p className="mt-1 text-2xl font-semibold tabular-nums text-slate-900 dark:text-slate-50">
              {seats.length - booked}
            </p>
          </div>
        </div>

        <div className="rounded border border-slate-200 p-4 dark:border-slate-800">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            Seat detail
          </p>
          {selected ? (
            <dl className="mt-2 grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
              <dt className="text-slate-500">Seat</dt>
              <dd className="text-right font-semibold tabular-nums text-slate-900 dark:text-slate-100">
                {selected.seatNo}
              </dd>
              <dt className="text-slate-500">Class</dt>
              <dd className="text-right text-slate-800 dark:text-slate-200">
                {TYPE_LABEL[selected.type]}
              </dd>
              <dt className="text-slate-500">State</dt>
              <dd className="text-right text-slate-800 dark:text-slate-200">
                {selected.booked ? 'Booked' : 'Available'}
              </dd>
              <dt className="text-slate-500">Passenger</dt>
              <dd className="text-right text-slate-800 dark:text-slate-200">
                {selected.passengerName ?? '—'}
              </dd>
            </dl>
          ) : (
            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
              Select a seat to inspect its booking state and passenger.
            </p>
          )}
        </div>

        <div className="flex flex-wrap gap-x-4 gap-y-2">
          {(Object.keys(TYPE_LABEL) as SeatType[]).map((type) => (
            <span
              key={type}
              className="inline-flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
              <span className={cn('h-3.5 w-3.5 rounded border', availableClass[type])} />
              {TYPE_LABEL[type]}
            </span>
          ))}
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
            <span className="h-3.5 w-3.5 rounded border border-slate-900 bg-slate-900 dark:border-slate-600 dark:bg-slate-700" />
            Booked
          </span>
        </div>
      </div>
    </div>
  );
}