export type Tone = 'success' | 'info' | 'warning' | 'danger' | 'neutral';

const SUCCESS = [
'ACTIVE',
'CONFIRMED',
'COMPLETED',
'SUCCESS',
'VERIFIED',
'IN_SERVICE',
'SENT',
'VALID',
'PLATINUM'];

const INFO = [
'SCHEDULED',
'IN_PROGRESS',
'BOARDING',
'DEPARTED',
'INSERT',
'GOLD',
'ROUTINE'];

const WARNING = [
'PENDING',
'DELAYED',
'MAINTENANCE',
'QUEUED',
'UPDATE',
'NO_SHOW',
'INSPECTION',
'SILVER',
'EXPIRING'];

const DANGER = [
'CANCELLED',
'FAILED',
'EXPIRED',
'REJECTED',
'REPAIR',
'DELETE',
'URGENT',
'RETIRED'];


export function toneFor(status: string): Tone {
  const key = status.toUpperCase();
  if (SUCCESS.includes(key)) return 'success';
  if (INFO.includes(key)) return 'info';
  if (WARNING.includes(key)) return 'warning';
  if (DANGER.includes(key)) return 'danger';
  return 'neutral';
}

export function expiryTone(days: number): Tone {
  if (days < 0) return 'danger';
  if (days <= 30) return 'warning';
  if (days <= 90) return 'info';
  return 'success';
}

export function expiryLabel(days: number): string {
  if (days < 0) return `Expired ${Math.abs(days)}d ago`;
  if (days === 0) return 'Expires today';
  return `${days}d left`;
}