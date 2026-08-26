import React, { useState } from 'react';
import { MegaphoneIcon, ScrollTextIcon, ShieldCheckIcon, UsersIcon } from 'lucide-react';
import { PageHeader } from '../components/ui/PageHeader';
import { Panel } from '../components/ui/Panel';
import { StatCard } from '../components/ui/StatCard';
import { StatusBadge } from '../components/ui/StatusBadge';
import { Button } from '../components/ui/Button';
import { Switch } from '../components/ui/Switch';
import { Tabs } from '../components/ui/Tabs';
import { Column, DataTable } from '../components/ui/DataTable';
import { Select } from '../components/ui/Field';
import { AuditDiffModal } from '../components/system/AuditDiffModal';
import { BroadcastModal } from '../components/system/BroadcastModal';
import { auditLogs, systemNotifications, systemUsers } from '../data/system';
import { AuditLog, SystemNotification, SystemUser } from '../types/system';
import { dateTime, num, shortDate } from '../utils/format';

export function SystemCenter() {
  const [tab, setTab] = useState('audit');
  const [tableFilter, setTableFilter] = useState('ALL');
  const [actionFilter, setActionFilter] = useState('ALL');
  const [diffLog, setDiffLog] = useState<AuditLog | null>(null);
  const [broadcastOpen, setBroadcastOpen] = useState(false);
  const [userActive, setUserActive] = useState<Record<string, boolean>>(
    Object.fromEntries(systemUsers.map((u) => [u.id, u.isActive]))
  );

  const filteredLogs = auditLogs.filter(
    (l) =>
    (tableFilter === 'ALL' || l.tableName === tableFilter) && (
    actionFilter === 'ALL' || l.action === actionFilter)
  );

  const auditColumns: Column<AuditLog>[] = [
  {
    key: 'time',
    header: 'Timestamp',
    alwaysVisible: true,
    sortValue: (l) => l.loggedAt,
    render: (l) =>
    <span className="text-xs tabular-nums text-slate-700 dark:text-slate-300">
          {dateTime(l.loggedAt)}
        </span>

  },
  {
    key: 'table',
    header: 'Table',
    sortValue: (l) => l.tableName,
    render: (l) =>
    <span className="font-mono text-xs font-semibold text-slate-900 dark:text-slate-100">
          {l.tableName}
        </span>

  },
  {
    key: 'action',
    header: 'Action',
    sortValue: (l) => l.action,
    render: (l) => <StatusBadge label={l.action} />
  },
  {
    key: 'record',
    header: 'Record',
    render: (l) =>
    <span className="font-mono text-xs tabular-nums text-slate-600 dark:text-slate-400">
          {l.recordRef}
        </span>

  },
  {
    key: 'by',
    header: 'Performed by',
    sortValue: (l) => l.performedBy,
    render: (l) =>
    <span className="block max-w-[220px] truncate text-slate-700 dark:text-slate-300">
          {l.performedBy}
        </span>

  },
  {
    key: 'ip',
    header: 'IP address',
    render: (l) =>
    <span className="font-mono text-xs tabular-nums text-slate-600 dark:text-slate-400">
          {l.ipAddress}
        </span>

  },
  {
    key: 'diff',
    header: '',
    align: 'right',
    alwaysVisible: true,
    render: (l) =>
    <Button size="sm" onClick={() => setDiffLog(l)}>
          View diff
        </Button>

  }];


  const notificationColumns: Column<SystemNotification>[] = [
  {
    key: 'title',
    header: 'Broadcast',
    alwaysVisible: true,
    sortValue: (n) => n.title,
    render: (n) =>
    <div className="min-w-0">
          <p className="font-semibold text-slate-900 dark:text-slate-100">{n.title}</p>
          <p className="max-w-[420px] truncate text-xs text-slate-500 dark:text-slate-400">
            {n.body}
          </p>
        </div>

  },
  {
    key: 'channel',
    header: 'Channel',
    sortValue: (n) => n.channel,
    render: (n) =>
    <span className="rounded border border-slate-200 bg-slate-50 px-1.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
          {n.channel}
        </span>

  },
  { key: 'audience', header: 'Audience', render: (n) => n.audience },
  {
    key: 'recipients',
    header: 'Recipients',
    align: 'right',
    sortValue: (n) => n.recipients,
    render: (n) => <span className="tabular-nums">{num(n.recipients)}</span>
  },
  {
    key: 'status',
    header: 'Delivery',
    sortValue: (n) => n.status,
    render: (n) => <StatusBadge label={n.status} />
  },
  {
    key: 'sent',
    header: 'Sent at',
    align: 'right',
    sortValue: (n) => n.sentAt,
    render: (n) =>
    <span className="text-xs tabular-nums text-slate-500">{dateTime(n.sentAt)}</span>

  }];


  const userColumns: Column<SystemUser>[] = [
  {
    key: 'user',
    header: 'Account',
    alwaysVisible: true,
    sortValue: (u) => u.fullName,
    render: (u) =>
    <div>
          <p className="font-semibold text-slate-900 dark:text-slate-100">{u.fullName}</p>
          <p className="text-xs text-slate-500">{u.email}</p>
        </div>

  },
  {
    key: 'role',
    header: 'Role',
    sortValue: (u) => u.role,
    render: (u) =>
    <StatusBadge
      label={u.role}
      tone={u.role === 'ADMIN' ? 'info' : u.role === 'DRIVER' ? 'warning' : 'neutral'} />


  },
  {
    key: 'lastLogin',
    header: 'Last login',
    sortValue: (u) => u.lastLoginAt,
    render: (u) =>
    <span className="text-xs tabular-nums text-slate-600 dark:text-slate-400">
          {dateTime(u.lastLoginAt)}
        </span>

  },
  {
    key: 'created',
    header: 'Created',
    sortValue: (u) => u.createdAt,
    render: (u) =>
    <span className="text-xs tabular-nums text-slate-500">{shortDate(u.createdAt)}</span>

  },
  {
    key: 'active',
    header: 'Activation',
    align: 'right',
    render: (u) =>
    <div className="flex items-center justify-end gap-2">
          <StatusBadge
        label={userActive[u.id] ? 'ACTIVE' : 'INACTIVE'}
        tone={userActive[u.id] ? 'success' : 'neutral'} />
      
          <Switch
        checked={userActive[u.id]}
        onChange={(next) => setUserActive((prev) => ({ ...prev, [u.id]: next }))}
        label={`${u.fullName} account active`} />
      
        </div>

  }];


  return (
    <div className="space-y-6">
      <PageHeader
        title="Security, Audit Logs & System Center"
        subtitle="Immutable change history, broadcast delivery logs and account role management."
        actions={
        <Button variant="primary" onClick={() => setBroadcastOpen(true)}>
            <MegaphoneIcon className="h-4 w-4" />
            Send broadcast
          </Button>
        } />
      

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Audit entries (24h)"
          value={num(auditLogs.length)}
          hint="system.audit_logs · append only"
          icon={<ScrollTextIcon className="h-4 w-4" />} />
        
        <StatCard
          label="Privileged accounts"
          value={num(systemUsers.filter((u) => u.role === 'ADMIN').length)}
          hint="ADMIN role with network-wide access"
          icon={<ShieldCheckIcon className="h-4 w-4" />} />
        
        <StatCard
          label="Failed deliveries"
          value={num(systemNotifications.filter((n) => n.status === 'FAILED').length)}
          hint="Broadcast jobs needing retry"
          accent="red"
          icon={<MegaphoneIcon className="h-4 w-4" />} />
        
        <StatCard
          label="Deactivated accounts"
          value={num(Object.values(userActive).filter((v) => !v).length)}
          hint="Blocked from signing in"
          icon={<UsersIcon className="h-4 w-4" />} />
        
      </div>

      <Tabs
        items={[
        { id: 'audit', label: 'Audit trail', count: auditLogs.length },
        { id: 'broadcast', label: 'Notification centre', count: systemNotifications.length },
        { id: 'users', label: 'Users & roles', count: systemUsers.length }]
        }
        value={tab}
        onChange={setTab} />
      

      {tab === 'audit' &&
      <Panel bodyClassName="p-0">
          <DataTable
          rows={filteredLogs}
          columns={auditColumns}
          rowKey={(l) => l.id}
          searchValue={(l) => `${l.tableName} ${l.recordRef} ${l.performedBy} ${l.ipAddress}`}
          searchPlaceholder="Search record, user or IP…"
          pageSize={8}
          toolbarLeft={
          <div className="flex items-center gap-2">
                <Select
              aria-label="Table filter"
              value={tableFilter}
              onChange={(e) => setTableFilter(e.target.value)}
              className="w-[170px] font-mono text-xs">
              
                  <option value="ALL">All tables</option>
                  {[
              'biz.bookings',
              'fin.payments',
              'biz.trips',
              'fin.fare_rules',
              'core.drivers',
              'core.vehicles'].
              map((t) =>
              <option key={t} value={t}>
                      {t}
                    </option>
              )}
                </Select>
                <Select
              aria-label="Action filter"
              value={actionFilter}
              onChange={(e) => setActionFilter(e.target.value)}
              className="w-[130px]">
              
                  <option value="ALL">All actions</option>
                  <option value="INSERT">INSERT</option>
                  <option value="UPDATE">UPDATE</option>
                  <option value="DELETE">DELETE</option>
                </Select>
              </div>
          } />
        
        </Panel>
      }

      {tab === 'broadcast' &&
      <Panel bodyClassName="p-0" title="Broadcast delivery log">
          <DataTable
          rows={systemNotifications}
          columns={notificationColumns}
          rowKey={(n) => n.id}
          searchValue={(n) => `${n.title} ${n.body} ${n.channel} ${n.audience}`}
          searchPlaceholder="Search broadcast or audience…"
          pageSize={8}
          toolbarRight={
          <Button size="sm" variant="primary" onClick={() => setBroadcastOpen(true)}>
                <MegaphoneIcon className="h-3.5 w-3.5" />
                New broadcast
              </Button>
          } />
        
        </Panel>
      }

      {tab === 'users' &&
      <Panel bodyClassName="p-0" title="User accounts & role permissions">
          <DataTable
          rows={systemUsers}
          columns={userColumns}
          rowKey={(u) => u.id}
          searchValue={(u) => `${u.fullName} ${u.email} ${u.role}`}
          searchPlaceholder="Search account, email or role…"
          pageSize={8} />
        
        </Panel>
      }

      <AuditDiffModal log={diffLog} onClose={() => setDiffLog(null)} />
      <BroadcastModal open={broadcastOpen} onClose={() => setBroadcastOpen(false)} />
    </div>);

}