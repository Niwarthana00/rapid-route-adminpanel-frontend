import React, { useEffect, useState } from 'react';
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
import { AuditLog, SystemNotification, SystemUser } from '../types/system';
import { systemApi } from '../services/api';
import { dateTime, num, shortDate } from '../utils/format';

export function SystemCenter() {
  const [tab, setTab] = useState('audit');
  const [tableFilter, setTableFilter] = useState('ALL');
  const [actionFilter, setActionFilter] = useState('ALL');
  const [diffLog, setDiffLog] = useState<AuditLog | null>(null);
  const [broadcastOpen, setBroadcastOpen] = useState(false);
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>([]);
  const [notifications, setNotifications] = useState<SystemNotification[]>([]);
  const [systemUsers, setSystemUsers] = useState<SystemUser[]>([]);
  const [userActive, setUserActive] = useState<Record<string, boolean>>({});

  const loadSystemData = async () => {
    try {
      const [logs, notifs, users] = await Promise.all([
        systemApi.getAuditLogs(),
        systemApi.getNotifications(),
        systemApi.getUsers(),
      ]);
      setAuditLogs(logs);
      setNotifications(notifs);
      setSystemUsers(users);
      setUserActive(Object.fromEntries(users.map((u) => [u.id, u.isActive])));
    } catch (err) {
      console.error('Error loading system data:', err);
    }
  };

  useEffect(() => {
    loadSystemData();
  }, []);

  const handleBroadcast = async (notification: Partial<SystemNotification>) => {
    try {
      await systemApi.broadcastNotification(notification);
      setBroadcastOpen(false);
      loadSystemData();
    } catch (err) {
      console.error('Failed to broadcast notification:', err);
    }
  };

  const filteredLogs = auditLogs.filter(
    (l) =>
      (tableFilter === 'ALL' || l.tableName === tableFilter) &&
      (actionFilter === 'ALL' || l.action === actionFilter)
  );

  const auditColumns: Column<AuditLog>[] = [
    {
      key: 'time',
      header: 'Timestamp',
      alwaysVisible: true,
      sortValue: (l) => l.loggedAt,
      render: (l) => (
        <span className="text-xs tabular-nums text-slate-700 dark:text-slate-300">
          {dateTime(l.loggedAt)}
        </span>
      ),
    },
    {
      key: 'table',
      header: 'Table',
      sortValue: (l) => l.tableName,
      render: (l) => (
        <span className="font-mono text-xs font-semibold text-slate-900 dark:text-slate-100">
          {l.tableName}
        </span>
      ),
    },
    {
      key: 'action',
      header: 'Action',
      sortValue: (l) => l.action,
      render: (l) => <StatusBadge label={l.action} />,
    },
    {
      key: 'record',
      header: 'Record',
      render: (l) => (
        <span className="font-mono text-xs tabular-nums text-slate-600 dark:text-slate-400">
          {l.recordRef}
        </span>
      ),
    },
    {
      key: 'by',
      header: 'Performed by',
      sortValue: (l) => l.performedBy,
      render: (l) => (
        <span className="block max-w-[220px] truncate text-slate-700 dark:text-slate-300">
          {l.performedBy}
        </span>
      ),
    },
    {
      key: 'ip',
      header: 'IP address',
      render: (l) => (
        <span className="font-mono text-xs tabular-nums text-slate-600 dark:text-slate-400">
          {l.ipAddress}
        </span>
      ),
    },
    {
      key: 'diff',
      header: '',
      align: 'right',
      alwaysVisible: true,
      render: (l) => (
        <Button size="sm" onClick={() => setDiffLog(l)}>
          View diff
        </Button>
      ),
    },
  ];

  const notifColumns: Column<SystemNotification>[] = [
    {
      key: 'title',
      header: 'Notification content',
      alwaysVisible: true,
      sortValue: (n) => n.title,
      render: (n) => (
        <div className="max-w-[340px]">
          <p className="font-semibold text-slate-900 dark:text-slate-100">{n.title}</p>
          <p className="truncate text-xs text-slate-500">{n.body}</p>
        </div>
      ),
    },
    {
      key: 'channel',
      header: 'Channel',
      sortValue: (n) => n.channel,
      render: (n) => (
        <span className="rounded border border-slate-200 px-1.5 py-0.5 text-xs font-semibold uppercase tracking-wide text-slate-700 dark:border-slate-700 dark:text-slate-300">
          {n.channel}
        </span>
      ),
    },
    {
      key: 'audience',
      header: 'Target audience',
      render: (n) => <span className="text-xs text-slate-600 dark:text-slate-400">{n.audience}</span>,
    },
    {
      key: 'recipients',
      header: 'Recipients',
      align: 'right',
      sortValue: (n) => n.recipients,
      render: (n) => <span className="tabular-nums font-medium">{num(n.recipients)}</span>,
    },
    {
      key: 'status',
      header: 'Status',
      sortValue: (n) => n.status,
      render: (n) => <StatusBadge label={n.status} />,
    },
    {
      key: 'sentAt',
      header: 'Sent at',
      sortValue: (n) => n.sentAt,
      render: (n) => (
        <span className="text-xs tabular-nums text-slate-500">
          {dateTime(n.sentAt)}
        </span>
      ),
    },
  ];

  const userColumns: Column<SystemUser>[] = [
    {
      key: 'name',
      header: 'User',
      alwaysVisible: true,
      sortValue: (u) => u.fullName,
      render: (u) => (
        <div>
          <p className="font-semibold text-slate-900 dark:text-slate-100">{u.fullName}</p>
          <p className="text-xs text-slate-500">{u.email}</p>
        </div>
      ),
    },
    {
      key: 'role',
      header: 'System role',
      sortValue: (u) => u.role,
      render: (u) => (
        <StatusBadge
          label={u.role}
          tone={u.role === 'ADMIN' ? 'info' : u.role === 'DRIVER' ? 'warning' : 'neutral'}
        />
      ),
    },
    {
      key: 'login',
      header: 'Last login',
      sortValue: (u) => u.lastLoginAt,
      render: (u) => (
        <span className="text-xs tabular-nums text-slate-600 dark:text-slate-400">
          {dateTime(u.lastLoginAt)}
        </span>
      ),
    },
    {
      key: 'created',
      header: 'Account created',
      sortValue: (u) => u.createdAt,
      render: (u) => (
        <span className="text-xs tabular-nums text-slate-500">
          {shortDate(u.createdAt)}
        </span>
      ),
    },
    {
      key: 'active',
      header: 'Active',
      align: 'center',
      render: (u) => (
        <Switch
          checked={userActive[u.id] ?? u.isActive}
          onChange={(checked) =>
            setUserActive((prev) => ({ ...prev, [u.id]: checked }))
          }
          aria-label={`Toggle user ${u.fullName}`}
        />
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="System Administration, Audit Trail & Broadcasts"
        subtitle="Immutable database transaction ledger, change diff inspection, emergency passenger broadcast notifications and user RBAC."
        actions={
          <Button variant="primary" onClick={() => setBroadcastOpen(true)}>
            <MegaphoneIcon className="h-4 w-4" />
            Broadcast alert
          </Button>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Total audit log entries"
          value={num(auditLogs.length)}
          hint="Immutable database changes"
          icon={<ScrollTextIcon className="h-4 w-4" />}
        />
        <StatCard
          label="Broadcast notifications sent"
          value={num(notifications.length)}
          hint="Across SMS, Push, WhatsApp"
          icon={<MegaphoneIcon className="h-4 w-4" />}
        />
        <StatCard
          label="Active operators & admins"
          value={num(systemUsers.filter((u) => u.isActive).length)}
          hint={`of ${systemUsers.length} provisioned accounts`}
          icon={<UsersIcon className="h-4 w-4" />}
        />
        <StatCard
          label="System security status"
          value="ENFORCED"
          hint="PostgreSQL RLS & MFA active"
          accent="blue"
          icon={<ShieldCheckIcon className="h-4 w-4" />}
        />
      </div>

      <Panel bodyClassName="p-0">
        <div className="border-b border-slate-200 px-4 py-3 dark:border-slate-800">
          <Tabs
            active={tab}
            onChange={setTab}
            tabs={[
              { id: 'audit', label: 'Database Audit Log Ledger', count: auditLogs.length },
              { id: 'notifications', label: 'Broadcast History', count: notifications.length },
              { id: 'users', label: 'User RBAC & Access Management', count: systemUsers.length },
            ]}
          />
        </div>

        {tab === 'audit' ? (
          <div>
            <div className="flex flex-wrap items-center gap-3 border-b border-slate-100 px-4 py-3 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-slate-500">Table:</span>
                <Select
                  className="w-40"
                  value={tableFilter}
                  onChange={(e) => setTableFilter(e.target.value)}>
                  <option value="ALL">All tables</option>
                  <option value="biz.bookings">biz.bookings</option>
                  <option value="biz.trips">biz.trips</option>
                  <option value="fin.payments">fin.payments</option>
                  <option value="fin.fare_rules">fin.fare_rules</option>
                  <option value="core.drivers">core.drivers</option>
                  <option value="core.vehicles">core.vehicles</option>
                </Select>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-slate-500">Action:</span>
                <Select
                  className="w-32"
                  value={actionFilter}
                  onChange={(e) => setActionFilter(e.target.value)}>
                  <option value="ALL">All actions</option>
                  <option value="INSERT">INSERT</option>
                  <option value="UPDATE">UPDATE</option>
                  <option value="DELETE">DELETE</option>
                </Select>
              </div>
            </div>
            <DataTable
              rows={filteredLogs}
              columns={auditColumns}
              rowKey={(l) => l.id}
              searchValue={(l) => `${l.tableName} ${l.recordRef} ${l.performedBy} ${l.ipAddress}`}
              searchPlaceholder="Search audit trail by table, record ref, user, IP…"
              pageSize={10}
            />
          </div>
        ) : tab === 'notifications' ? (
          <DataTable
            rows={notifications}
            columns={notifColumns}
            rowKey={(n) => n.id}
            searchValue={(n) => `${n.title} ${n.body} ${n.audience} ${n.channel}`}
            searchPlaceholder="Search broadcast dispatches…"
            pageSize={10}
          />
        ) : (
          <DataTable
            rows={systemUsers}
            columns={userColumns}
            rowKey={(u) => u.id}
            searchValue={(u) => `${u.fullName} ${u.email} ${u.role}`}
            searchPlaceholder="Search system users…"
            pageSize={10}
          />
        )}
      </Panel>

      <AuditDiffModal log={diffLog} onClose={() => setDiffLog(null)} />

      <BroadcastModal
        open={broadcastOpen}
        onClose={() => setBroadcastOpen(false)}
        onSend={handleBroadcast}
      />
    </div>
  );
}