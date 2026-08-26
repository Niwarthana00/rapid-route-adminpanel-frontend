import React from 'react';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { Field, Select, TextArea, TextInput } from '../ui/Field';
import { Trip } from '../../types/biz';

interface DelayReasonModalProps {
  open: boolean;
  onClose: () => void;
  trip: Trip | null;
  onSave: (tripId: string, minutes: number, reason: string) => void;
}

const REASONS = [
'Traffic congestion',
'Vehicle breakdown',
'Passenger medical emergency',
'Adverse weather',
'Road closure / diversion',
'Crew changeover delay'];


export function DelayReasonModal({
  open,
  onClose,
  trip,
  onSave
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

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Log delay reason"
      description={`${trip.tripRef} · Route ${trip.routeNumber} · ${trip.registrationNo}`}
      footer={
      <>
          <Button onClick={onClose}>Cancel</Button>
          <Button
          variant="primary"
          onClick={() => {
            onSave(trip.id, minutes, note || reason);
            onClose();
          }}>
          
            Save delay
          </Button>
        </>
      }>
      
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Delay (minutes)" htmlFor="dl-min">
          <TextInput
            id="dl-min"
            type="number"
            value={minutes}
            onChange={(e) => setMinutes(Number(e.target.value))}
            className="tabular-nums" />
          
        </Field>
        <Field label="Reason category" htmlFor="dl-reason">
          <Select
            id="dl-reason"
            value={reason}
            onChange={(e) => setReason(e.target.value)}>
            
            {REASONS.map((r) =>
            <option key={r} value={r}>
                {r}
              </option>
            )}
          </Select>
        </Field>
        <Field
          label="Dispatcher note"
          htmlFor="dl-note"
          className="sm:col-span-2"
          hint="Visible to passengers if a service alert is broadcast.">
          
          <TextArea
            id="dl-note"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Describe what happened and the recovery action taken." />
          
        </Field>
      </div>
    </Modal>);

}