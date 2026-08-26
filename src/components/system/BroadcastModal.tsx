import React, { useState } from 'react';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { Field, Select, TextArea, TextInput } from '../ui/Field';
import { NotificationChannel } from '../../types/system';
import { cn } from '../../utils/cn';

const CHANNELS: NotificationChannel[] = ['PUSH', 'SMS', 'EMAIL', 'WHATSAPP'];

export function BroadcastModal({
  open,
  onClose



}: {open: boolean;onClose: () => void;}) {
  const [channels, setChannels] = useState<NotificationChannel[]>(['PUSH', 'SMS']);

  const toggle = (channel: NotificationChannel) =>
  setChannels((prev) =>
  prev.includes(channel) ? prev.filter((c) => c !== channel) : [...prev, channel]
  );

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
          <Button variant="primary" onClick={onClose}>
            Send broadcast
          </Button>
        </>
      }>
      
      <div className="space-y-4">
        <Field label="Title" htmlFor="b-title">
          <TextInput id="b-title" placeholder="e.g. Route 138 diversion tomorrow" />
        </Field>
        <Field label="Message" htmlFor="b-body">
          <TextArea
            id="b-body"
            rows={4}
            placeholder="Keep SMS copy under 160 characters for single-segment delivery." />
          
        </Field>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Audience" htmlFor="b-audience">
            <Select id="b-audience" defaultValue="ALL_APP_USERS">
              <option value="ALL_APP_USERS">All app users</option>
              <option value="ROUTE_TICKET_HOLDERS">Ticket holders on a route</option>
              <option value="LOYALTY_GOLD_PLUS">GOLD + PLATINUM members</option>
              <option value="ACTIVE_DRIVERS">All active drivers</option>
              <option value="COMPLIANCE_TEAM">Fleet compliance team</option>
            </Select>
          </Field>
          <Field label="Send at" htmlFor="b-when">
            <TextInput id="b-when" type="datetime-local" defaultValue="2026-08-25T12:00" />
          </Field>
        </div>
        <div>
          <p className="mb-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300">
            Channels
          </p>
          <div className="flex flex-wrap gap-1.5">
            {CHANNELS.map((channel) => {
              const on = channels.includes(channel);
              return (
                <button
                  key={channel}
                  type="button"
                  aria-pressed={on}
                  onClick={() => toggle(channel)}
                  className={cn(
                    'h-9 rounded border px-3 text-xs font-semibold transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600',
                    on ?
                    'border-blue-600 bg-blue-600 text-white' :
                    'border-slate-200 bg-white text-slate-500 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400 dark:hover:bg-slate-800'
                  )}>
                  
                  {channel}
                </button>);

            })}
          </div>
        </div>
      </div>
    </Modal>);

}