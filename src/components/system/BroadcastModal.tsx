import React, { useState } from 'react';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { Field, Select, TextArea, TextInput } from '../ui/Field';
import { NotificationChannel, SystemNotification } from '../../types/system';
import { cn } from '../../utils/cn';

const CHANNELS: NotificationChannel[] = ['PUSH', 'SMS', 'EMAIL', 'WHATSAPP'];

export interface BroadcastModalProps {
  open: boolean;
  onClose: () => void;
  onSend?: (notification: Partial<SystemNotification>) => void;
}

export function BroadcastModal({ open, onClose, onSend }: BroadcastModalProps) {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [target, setTarget] = useState('ALL_PASSENGERS');
  const [channels, setChannels] = useState<NotificationChannel[]>(['PUSH', 'SMS']);

  const toggle = (channel: NotificationChannel) =>
    setChannels((prev) =>
      prev.includes(channel) ? prev.filter((c) => c !== channel) : [...prev, channel]
    );

  const handleSend = () => {
    if (onSend) {
      onSend({
        title,
        body,
        channel: channels[0] || 'PUSH',
        audience: target,
        sentAt: new Date().toISOString(),
        recipients: 0,
        status: 'SENT',
      });
    }
    onClose();
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      size="lg"
      title="Send broadcast"
      description="Queues delivery jobs in system.notifications across the selected channels."
      footer={
        <>
          <Button onClick={onClose}>Cancel</Button>
          <Button variant="primary" onClick={handleSend}>
            Send broadcast
          </Button>
        </>
      }>
      <div className="space-y-4">
        <Field label="Notification title" htmlFor="b-title">
          <TextInput
            id="b-title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. Route 154 service disruption"
          />
        </Field>
        <Field label="Message body" htmlFor="b-body">
          <TextArea
            id="b-body"
            rows={3}
            value={body}
            onChange={(e) => setBody(e.target.value)}
            placeholder="Peliyagoda flyover maintenance causing 20-30 min delays..."
          />
        </Field>
        <Field label="Target audience" htmlFor="b-target">
          <Select id="b-target" value={target} onChange={(e) => setTarget(e.target.value)}>
            <option value="ALL_PASSENGERS">All registered passengers</option>
            <option value="ROUTE_COMMUTERS">Frequent commuters on specific route</option>
            <option value="ALL_DRIVERS">All active drivers</option>
            <option value="OPERATIONS_STAFF">Operations & dispatchers</option>
          </Select>
        </Field>
        <div>
          <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">
            Delivery channels
          </p>
          <div className="mt-2 flex flex-wrap gap-2">
            {CHANNELS.map((channel) => {
              const on = channels.includes(channel);
              return (
                <button
                  key={channel}
                  type="button"
                  onClick={() => toggle(channel)}
                  className={cn(
                    'rounded border px-3 py-1.5 text-xs font-semibold transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600',
                    on
                      ? 'border-blue-600 bg-blue-600 text-white'
                      : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
                  )}>
                  {channel}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </Modal>
  );
}