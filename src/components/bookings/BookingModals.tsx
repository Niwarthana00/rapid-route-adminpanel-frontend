import React, { useState } from 'react';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { StatusBadge } from '../ui/StatusBadge';
import { Field, Select, TextArea } from '../ui/Field';
import { Booking } from '../../types/biz';
import { dateTime, lkr, shortDate } from '../../utils/format';

const REASONS = [
'Passenger requested refund',
'Schedule change by operator',
'Vehicle breakdown',
'Duplicate booking',
'Payment failure'];


export function TicketModal({
  booking,
  onClose



}: {booking: Booking | null;onClose: () => void;}) {
  if (!booking) return null;
  return (
    <Modal
      open
      onClose={onClose}
      title={`Ticket ${booking.bookingRef}`}
      description="biz.bookings record with fare and journey detail."
      footer={<Button onClick={onClose}>Close</Button>}>
      
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded border border-slate-200 p-4 dark:border-slate-800">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Passenger
            </p>
            <p className="mt-0.5 text-base font-semibold text-slate-900 dark:text-slate-100">
              {booking.passengerName}
            </p>
            <p className="text-xs tabular-nums text-slate-500">{booking.passengerPhone}</p>
          </div>
          <div className="text-right">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Fare paid
            </p>
            <p className="mt-0.5 text-base font-semibold tabular-nums text-slate-900 dark:text-slate-100">
              {lkr(booking.fareLkr)}
            </p>
            <StatusBadge label={booking.status} className="mt-1" />
          </div>
        </div>
        <dl className="grid grid-cols-2 gap-x-4 gap-y-3 text-sm">
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Route
            </dt>
            <dd className="mt-0.5 text-slate-800 dark:text-slate-200">
              {booking.routeNumber} — {booking.routeName}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Service date
            </dt>
            <dd className="mt-0.5 tabular-nums text-slate-800 dark:text-slate-200">
              {shortDate(booking.serviceDate)}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Boarding
            </dt>
            <dd className="mt-0.5 text-slate-800 dark:text-slate-200">
              {booking.boardingHalt}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Alighting
            </dt>
            <dd className="mt-0.5 text-slate-800 dark:text-slate-200">
              {booking.alightingHalt}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Seat
            </dt>
            <dd className="mt-0.5 font-semibold tabular-nums text-slate-800 dark:text-slate-200">
              {booking.seatNo}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Booked at
            </dt>
            <dd className="mt-0.5 tabular-nums text-slate-800 dark:text-slate-200">
              {dateTime(booking.bookedAt)}
            </dd>
          </div>
        </dl>
        {booking.cancelReason &&
        <p className="rounded border border-[#FCA5A5] bg-[#FEE2E2] px-3 py-2 text-xs text-[#B91C1C] dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-300">
            Cancellation reason: {booking.cancelReason}
          </p>
        }
      </div>
    </Modal>);

}

export function CancelBookingModal({
  booking,
  onClose,
  onConfirm




}: {booking: Booking | null;onClose: () => void;onConfirm: (id: string, reason: string) => void;}) {
  const [reason, setReason] = useState(REASONS[0]);
  const [note, setNote] = useState('');
  if (!booking) return null;

  return (
    <Modal
      open
      onClose={onClose}
      title={`Cancel booking ${booking.bookingRef}`}
      description="Cancellation releases the seat and queues a refund against fin.payments."
      footer={
      <>
          <Button onClick={onClose}>Keep booking</Button>
          <Button
          variant="danger"
          onClick={() => {
            onConfirm(booking.id, note ? `${reason} — ${note}` : reason);
            onClose();
          }}>
          
            Cancel booking
          </Button>
        </>
      }>
      
      <div className="space-y-4">
        <div className="rounded border border-[#FDE68A] bg-[#FEF3C7] px-3 py-2.5 text-xs text-[#B45309] dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-300">
          {booking.passengerName} · seat {booking.seatNo} · {lkr(booking.fareLkr)} on route{' '}
          {booking.routeNumber} ({shortDate(booking.serviceDate)})
        </div>
        <Field label="Cancellation reason" htmlFor="c-reason">
          <Select id="c-reason" value={reason} onChange={(e) => setReason(e.target.value)}>
            {REASONS.map((r) =>
            <option key={r} value={r}>
                {r}
              </option>
            )}
          </Select>
        </Field>
        <Field label="Internal note" htmlFor="c-note">
          <TextArea
            id="c-note"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Optional detail recorded on the audit trail." />
          
        </Field>
      </div>
    </Modal>);

}