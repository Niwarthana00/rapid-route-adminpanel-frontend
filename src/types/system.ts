export type AuditAction = 'INSERT' | 'UPDATE' | 'DELETE';

export type AuditTable =
'biz.bookings' |
'fin.payments' |
'biz.trips' |
'fin.fare_rules' |
'core.drivers' |
'core.vehicles';

export interface AuditLog {
  id: string;
  loggedAt: string;
  tableName: AuditTable;
  action: AuditAction;
  recordRef: string;
  performedBy: string;
  ipAddress: string;
  oldValues: Record<string, string | number | boolean | null> | null;
  newValues: Record<string, string | number | boolean | null> | null;
}

export type NotificationChannel = 'PUSH' | 'SMS' | 'EMAIL' | 'WHATSAPP';
export type DeliveryStatus = 'SENT' | 'QUEUED' | 'FAILED';

export interface SystemNotification {
  id: string;
  title: string;
  body: string;
  channel: NotificationChannel;
  audience: string;
  recipients: number;
  status: DeliveryStatus;
  sentAt: string;
}

export type UserRole = 'ADMIN' | 'DRIVER' | 'PASSENGER';

export interface SystemUser {
  id: string;
  fullName: string;
  email: string;
  role: UserRole;
  isActive: boolean;
  lastLoginAt: string;
  createdAt: string;
}

export interface HeaderNotification {
  id: string;
  title: string;
  detail: string;
  at: string;
  tone: 'urgent' | 'warning' | 'info';
  unread: boolean;
}