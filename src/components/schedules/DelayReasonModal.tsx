import React from 'react';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { Field, Select, TextArea, TextInput } from '../ui/Field';
import { Trip } from '../../types/biz';

export interface DelayReasonModalProps {
  open?: boolean;
  onClose: () => void;
  trip: Trip | null;
  onSave?: (tripId: string, minutes: number, reason: string) => void;
}

const REASONS = [
  'Traffic congestion',
  'Vehicle breakdown',
  'Passenger medical emergency',
  'Adverse weather',
  'Road closure / diversion',
  'Crew changeover delay',
];

export function DelayReasonModal({
  open,
  onClose,
  trip,
  onSave,
}: DelayReasonModalProps) {
  const [minutes, setMinutes] = React.useState(trip?.delayMinutes ?? 10);
  const [reason, setReason] = React.useState(REASONS[0]);
  const [note, setNote] = React.useState('');

  React.useEffect(() => {
    if (trip) {
      setMinutes(trip.delayMinutes ?? 10);
      setNote(trip.delayReason ?? '');
    }
  }, [trip]);

  if (!trip) return null;

  const isModalOpen = open !== undefined ? open : Boolean(trip);

  const handleSave = () => {
    if (onSave) {
      onSave(trip.id, Number(minutes) || 0, note ? `${reason}: ${note}` : reason);
    }
    onClose();
  };

  return (
    <Modal
      open={isModalOpen}
      onClose={onClose}
      title={`Log delay for trip ${trip.tripRef}`}
      description="Updates trip status to DELAYED and broadcasts an alert to passenger mobile apps."
      footer={
        <>
          <Button onClick={onClose}>Cancel</Button>
          <Button variant="danger" onClick={handleSave}>
            Apply delay status
          </Button>
        </>
      }>
      <div className="grid gap-4">
        <Field label="Estimated delay duration (minutes)" htmlFor="d-minutes">
          <TextInput
            id="d-minutes"
            type="number"
            value={minutes}
            onChange={(e) => setMinutes(Number(e.target.value))}
            className="tabular-nums"
          />
        </Field>
        <Field label="Primary cause category" htmlFor="d-cat">
          <Select id="d-cat" value={reason} onChange={(e) => setReason(e.target.value)}>
            {REASONS.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </Select>
        </Field>
        <Field label="Detailed dispatch notes" htmlFor="d-note">
          <TextArea
            id="d-note"
            rows={3}
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="e.g. Heavy rainfall and flooding near Kaduwela interchange."
          />
        </Field>
      </div>
    </Modal>
  );
}