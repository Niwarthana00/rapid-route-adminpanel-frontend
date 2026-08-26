import {
  AuditLog,
  HeaderNotification,
  SystemNotification,
  SystemUser } from
'../types/system';

export const auditLogs: AuditLog[] = [
{
  id: 'AUD-70011',
  loggedAt: '2026-08-25T09:12:44',
  tableName: 'fin.payments',
  action: 'UPDATE',
  recordRef: 'TXN-99120450',
  performedBy: 'finance.ops@rapidroute.lk',
  ipAddress: '10.14.22.81',
  oldValues: { status: 'PENDING', amount_lkr: 1320, gateway_code: 'PENDING_AUTH' },
  newValues: { status: 'FAILED', amount_lkr: 1320, gateway_code: 'INSUFFICIENT_FUNDS' }
},
{
  id: 'AUD-70010',
  loggedAt: '2026-08-25T08:41:02',
  tableName: 'biz.bookings',
  action: 'UPDATE',
  recordRef: 'RR-8842025',
  performedBy: 'agent.pettah@rapidroute.lk',
  ipAddress: '10.14.19.44',
  oldValues: { status: 'CONFIRMED', seat_no: '15B', cancel_reason: null },
  newValues: { status: 'CANCELLED', seat_no: '15B', cancel_reason: 'Passenger requested refund — schedule change.' }
},
{
  id: 'AUD-70009',
  loggedAt: '2026-08-25T07:58:19',
  tableName: 'biz.trips',
  action: 'UPDATE',
  recordRef: 'TRP-20260825-0012',
  performedBy: 'dispatch.kadawatha@rapidroute.lk',
  ipAddress: '10.14.31.12',
  oldValues: { status: 'DEPARTED', delay_minutes: 0, delay_reason: null },
  newValues: { status: 'DELAYED', delay_minutes: 26, delay_reason: 'Heavy congestion at Peliyagoda flyover.' }
},
{
  id: 'AUD-70008',
  loggedAt: '2026-08-25T06:22:07',
  tableName: 'fin.fare_rules',
  action: 'INSERT',
  recordRef: 'FR-108',
  performedBy: 'admin@rapidroute.lk',
  ipAddress: '10.14.10.4',
  oldValues: null,
  newValues: { route_id: 'R-001', from_halt: 'Pettah Central Terminal', to_halt: 'Kegalle Town', base_fare_lkr: 200, per_km_rate_lkr: 10.6, ac_surcharge_lkr: 140 }
},
{
  id: 'AUD-70007',
  loggedAt: '2026-08-24T22:41:33',
  tableName: 'biz.bookings',
  action: 'INSERT',
  recordRef: 'RR-8842022',
  performedBy: 'kiosk.panadura@rapidroute.lk',
  ipAddress: '10.14.44.90',
  oldValues: null,
  newValues: { passenger: 'Ravindu Silva', seat_no: '09A', fare_lkr: 175, status: 'CONFIRMED' }
},
{
  id: 'AUD-70006',
  loggedAt: '2026-08-24T18:04:51',
  tableName: 'core.vehicles',
  action: 'UPDATE',
  recordRef: 'WP NH-1180',
  performedBy: 'fleet.lead@rapidroute.lk',
  ipAddress: '10.14.27.66',
  oldValues: { status: 'IN_SERVICE', odometer_km: 355_100 },
  newValues: { status: 'REPAIR', odometer_km: 356_020 }
},
{
  id: 'AUD-70005',
  loggedAt: '2026-08-24T15:19:10',
  tableName: 'core.drivers',
  action: 'DELETE',
  recordRef: 'D-0994',
  performedBy: 'admin@rapidroute.lk',
  ipAddress: '10.14.10.4',
  oldValues: { full_name: 'Ajith Pathirana', nic: '197722100411', status: 'INACTIVE' },
  newValues: null
},
{
  id: 'AUD-70004',
  loggedAt: '2026-08-24T11:02:28',
  tableName: 'fin.payments',
  action: 'UPDATE',
  recordRef: 'TXN-99120447',
  performedBy: 'finance.ops@rapidroute.lk',
  ipAddress: '10.14.22.81',
  oldValues: { status: 'SUCCESS', refunded_at: null },
  newValues: { status: 'REFUNDED', refunded_at: '2026-08-24T11:02:28' }
}];


export const systemNotifications: SystemNotification[] = [
{ id: 'NTF-401', title: 'Route 154 service disruption', body: 'Peliyagoda flyover closure — expect delays up to 30 minutes until 11:00.', channel: 'SMS', audience: 'Route 154 ticket holders', recipients: 1_284, status: 'SENT', sentAt: '2026-08-25T07:02:00' },
{ id: 'NTF-402', title: 'New AC intercity fleet on Route 001', body: 'Scania K250 coaches now serving Colombo — Kandy. Book from the app.', channel: 'PUSH', audience: 'All app users', recipients: 48_920, status: 'SENT', sentAt: '2026-08-24T09:30:00' },
{ id: 'NTF-403', title: 'Loyalty statement — August', body: 'Your points balance and tier progress for August 2026.', channel: 'EMAIL', audience: 'GOLD + PLATINUM members', recipients: 6_140, status: 'QUEUED', sentAt: '2026-08-25T12:00:00' },
{ id: 'NTF-404', title: 'Driver roster published', body: 'September roster is live. Confirm your shifts before 28 August.', channel: 'WHATSAPP', audience: 'All active drivers', recipients: 214, status: 'SENT', sentAt: '2026-08-23T16:45:00' },
{ id: 'NTF-405', title: 'Payment gateway maintenance', body: 'Card payments unavailable 02:00–03:00 on 26 August.', channel: 'PUSH', audience: 'All app users', recipients: 48_920, status: 'FAILED', sentAt: '2026-08-25T05:15:00' },
{ id: 'NTF-406', title: 'Fitness certificate reminder', body: 'WP NA-8891 fitness certificate expires in 3 days.', channel: 'EMAIL', audience: 'Fleet compliance team', recipients: 8, status: 'SENT', sentAt: '2026-08-25T06:00:00' }];


export const systemUsers: SystemUser[] = [
{ id: 'U-01', fullName: 'Ashan Dias', email: 'admin@rapidroute.lk', role: 'ADMIN', isActive: true, lastLoginAt: '2026-08-25T09:41:00', createdAt: '2021-06-01' },
{ id: 'U-02', fullName: 'Ruwani Silva', email: 'finance.ops@rapidroute.lk', role: 'ADMIN', isActive: true, lastLoginAt: '2026-08-25T08:12:00', createdAt: '2022-02-14' },
{ id: 'U-03', fullName: 'Nuwan Perera', email: 'nuwan.p@rapidroute.lk', role: 'DRIVER', isActive: true, lastLoginAt: '2026-08-25T05:22:00', createdAt: '2022-08-19' },
{ id: 'U-04', fullName: 'Mahesh Bandara', email: 'mahesh.b@rapidroute.lk', role: 'DRIVER', isActive: false, lastLoginAt: '2026-07-30T14:08:00', createdAt: '2023-01-05' },
{ id: 'U-05', fullName: 'Amali Rodrigo', email: 'amali.r@mail.lk', role: 'PASSENGER', isActive: true, lastLoginAt: '2026-08-25T06:48:00', createdAt: '2022-04-18' },
{ id: 'U-06', fullName: 'Dispatch Kadawatha', email: 'dispatch.kadawatha@rapidroute.lk', role: 'ADMIN', isActive: true, lastLoginAt: '2026-08-25T07:55:00', createdAt: '2023-09-11' },
{ id: 'U-07', fullName: 'Tharindu Jayawardena', email: 'tharindu.j@mail.lk', role: 'PASSENGER', isActive: true, lastLoginAt: '2026-08-24T21:30:00', createdAt: '2021-09-30' },
{ id: 'U-08', fullName: 'Kiosk Panadura', email: 'kiosk.panadura@rapidroute.lk', role: 'ADMIN', isActive: false, lastLoginAt: '2026-08-24T23:59:00', createdAt: '2024-05-02' }];


export const headerNotifications: HeaderNotification[] = [
{ id: 'HN-1', title: 'Breakdown — WP NH-1180', detail: 'AC compressor failure at Kiribathgoda. Replacement bus required.', at: '09:41', tone: 'urgent', unread: true },
{ id: 'HN-2', title: 'Trip TRP-20260825-0012 delayed 26 min', detail: 'Route 154 congestion at Peliyagoda flyover.', at: '07:58', tone: 'warning', unread: true },
{ id: 'HN-3', title: '3 driver licenses expiring in 30 days', detail: 'Sunil Wickramasinghe, Kasun Silva, Nuwan Perera.', at: '06:15', tone: 'warning', unread: true },
{ id: 'HN-4', title: 'Payment gateway broadcast failed', detail: 'NTF-405 push delivery failed for 48,920 recipients.', at: '05:20', tone: 'urgent', unread: false },
{ id: 'HN-5', title: 'Daily revenue posted', detail: 'LKR 1.28M settled for 24 August across 5 routes.', at: '00:05', tone: 'info', unread: false }];