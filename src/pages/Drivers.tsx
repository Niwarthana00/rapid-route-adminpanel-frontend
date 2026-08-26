import React, { useMemo, useState } from 'react';
import {
  BadgeCheckIcon,
  FileWarningIcon,
  PencilIcon,
  PlusIcon,
  ShieldQuestionIcon,
  UserCheckIcon,
  UsersRoundIcon } from
'lucide-react';
import { PageHeader } from '../components/ui/PageHeader';
import { Panel } from '../components/ui/Panel';
import { StatCard } from '../components/ui/StatCard';
import { StatusBadge } from '../components/ui/StatusBadge';
import { Button } from '../components/ui/Button';
import { Column, DataTable } from '../components/ui/DataTable';
import { RowMenu } from '../components/ui/RowMenu';
import { Select } from '../components/ui/Field';
import { Tabs } from '../components/ui/Tabs';
import { DriverFormModal } from '../components/drivers/DriverFormModal';
import { DocumentReviewModal } from '../components/drivers/DocumentReviewModal';
import { driverDocuments, drivers } from '../data/drivers';
import { Driver, DriverDocument } from '../types/core';
import { daysUntil, num, shortDate } from '../utils/format';
import { expiryLabel, expiryTone } from '../utils/status';

export function Drivers() {
  const [tab, setTab] = useState('directory');
  const [classFilter, setClassFilter] = useState('ALL');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<Driver | null>(null);
  const [docs, setDocs] = useState<DriverDocument[]>(driverDocuments);
  const [reviewDoc, setReviewDoc] = useState<DriverDocument | null>(null);

  const expiringSoon = drivers.filter((d) => {
    const days = daysUntil(d.licenseExpiry);
    return days >= 0 && days <= 30;
  });
  const unverified = docs.filter((d) => d.verification === 'PENDING');

  const filtered = useMemo(
    () =>
    drivers.filter(
      (d) =>
      (classFilter === 'ALL' || d.licenseClass === classFilter) && (
      statusFilter === 'ALL' || d.status === statusFilter)
    ),
    [classFilter, statusFilter]
  );

  const openEdit = (driver: Driver) => {
    setEditing(driver);
    setFormOpen(true);
  };

  const setVerification = (id: string, verification: 'VERIFIED' | 'REJECTED') =>
  setDocs((prev) =>
  prev.map((d) =>
  d.id === id ?
  {
    ...d,
    verification,
    verifiedBy: 'admin@rapidroute.lk',
    verifiedAt: '2026-08-25T09:52:00'
  } :
  d
  )
  );

  const driverColumns: Column<Driver>[] = [
  {
    key: 'name',
    header: 'Driver',
    alwaysVisible: true,
    sortValue: (d) => d.fullName,
    render: (d) =>
    <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded bg-slate-900 text-[11px] font-semibold text-white dark:bg-slate-700">
            {d.avatar}
          </span>
          <div className="min-w-0">
            <p className="truncate font-semibold text-slate-900 dark:text-slate-100">
              {d.fullName}
            </p>
            <p className="truncate text-xs text-slate-500 dark:text-slate-400">{d.id}</p>
          </div>
        </div>

  },
  {
    key: 'nic',
    header: 'NIC',
    sortValue: (d) => d.nic,
    render: (d) => <span className="font-mono text-xs tabular-nums">{d.nic}</span>
  },
  {
    key: 'license',
    header: 'License',
    sortValue: (d) => d.licenseNo,
    render: (d) =>
    <div>
          <p className="font-mono text-xs tabular-nums text-slate-800 dark:text-slate-200">
            {d.licenseNo}
          </p>
          <p className="text-xs text-slate-500">Class {d.licenseClass}</p>
        </div>

  },
  { key: 'phone', header: 'Phone', render: (d) => <span className="tabular-nums">{d.phone}</span> },
  {
    key: 'vehicle',
    header: 'Assigned vehicle',
    sortValue: (d) => d.assignedVehicle ?? 'zzz',
    render: (d) =>
    d.assignedVehicle ?
    <span className="tabular-nums">{d.assignedVehicle}</span> :

    <span className="text-slate-400">Unassigned</span>

  },
  {
    key: 'expiry',
    header: 'License expiry',
    sortValue: (d) => d.licenseExpiry,
    render: (d) => {
      const days = daysUntil(d.licenseExpiry);
      return (
        <div className="flex flex-col gap-1">
            <span className="tabular-nums text-slate-700 dark:text-slate-300">
              {shortDate(d.licenseExpiry)}
            </span>
            <StatusBadge label={expiryLabel(days)} tone={expiryTone(days)} />
          </div>);

    }
  },
  {
    key: 'status',
    header: 'Status',
    sortValue: (d) => d.status,
    render: (d) =>
    <div className="flex flex-wrap items-center gap-1.5">
          <StatusBadge label={d.status} />
          {d.onDuty && <StatusBadge label="ON DUTY" tone="info" />}
        </div>

  },
  {
    key: 'actions',
    header: '',
    align: 'right',
    alwaysVisible: true,
    render: (d) =>
    <RowMenu
      actions={[
      {
        label: 'Edit driver',
        icon: <PencilIcon className="h-3.5 w-3.5" />,
        onSelect: () => openEdit(d)
      },
      { label: 'View compliance docs', onSelect: () => setTab('documents') },
      { label: 'Assign vehicle', onSelect: () => openEdit(d) },
      {
        label: d.status === 'ACTIVE' ? 'Deactivate driver' : 'Reactivate driver',
        onSelect: () => undefined,
        destructive: d.status === 'ACTIVE'
      }]
      } />


  }];


  const docColumns: Column<DriverDocument>[] = [
  {
    key: 'driver',
    header: 'Driver',
    alwaysVisible: true,
    sortValue: (d) => d.driverName,
    render: (d) =>
    <div>
          <p className="font-semibold text-slate-900 dark:text-slate-100">
            {d.driverName}
          </p>
          <p className="text-xs text-slate-500">{d.driverId}</p>
        </div>

  },
  {
    key: 'type',
    header: 'Document',
    sortValue: (d) => d.docType,
    render: (d) =>
    <div>
          <p className="font-semibold text-slate-800 dark:text-slate-200">
            {d.docType.replace(/_/g, ' ')}
          </p>
          <p className="font-mono text-xs tabular-nums text-slate-500">{d.docNo}</p>
        </div>

  },
  {
    key: 'issued',
    header: 'Issued',
    sortValue: (d) => d.issuedAt,
    render: (d) => <span className="tabular-nums">{shortDate(d.issuedAt)}</span>
  },
  {
    key: 'expires',
    header: 'Expires',
    sortValue: (d) => d.expiresAt,
    render: (d) => {
      const days = daysUntil(d.expiresAt);
      return (
        <div className="flex flex-col gap-1">
            <span className="tabular-nums">{shortDate(d.expiresAt)}</span>
            <StatusBadge label={expiryLabel(days)} tone={expiryTone(days)} />
          </div>);

    }
  },
  {
    key: 'verification',
    header: 'Verification',
    sortValue: (d) => d.verification,
    render: (d) =>
    <div className="space-y-1">
          <StatusBadge label={d.verification} />
          {d.verifiedBy &&
      <p className="text-[11px] text-slate-500">
              {d.verifiedBy} · {shortDate(d.verifiedAt ?? '')}
            </p>
      }
        </div>

  },
  {
    key: 'review',
    header: '',
    align: 'right',
    alwaysVisible: true,
    render: (d) =>
    <Button size="sm" onClick={() => setReviewDoc(d)}>
          Review
        </Button>

  }];


  const expiringDocs = [...docs].sort(
    (a, b) => daysUntil(a.expiresAt) - daysUntil(b.expiresAt)
  );

  return (
    <div className="space-y-6">
      <PageHeader
        title="Driver Management & Compliance"
        subtitle="core.drivers directory with RMV license tracking, medical clearance and background-check verification."
        actions={
        <Button
          variant="primary"
          onClick={() => {
            setEditing(null);
            setFormOpen(true);
          }}>
          
            <PlusIcon className="h-4 w-4" />
            Add driver
          </Button>
        } />
      

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Total drivers"
          value={num(drivers.length)}
          hint={`${drivers.filter((d) => d.status === 'ACTIVE').length} active · ${drivers.filter((d) => d.status === 'INACTIVE').length} inactive`}
          icon={<UsersRoundIcon className="h-4 w-4" />} />
        
        <StatCard
          label="Active on duty"
          value={num(drivers.filter((d) => d.onDuty).length)}
          hint="Currently signed on to a trip"
          live
          icon={<UserCheckIcon className="h-4 w-4" />} />
        
        <StatCard
          label="Docs expiring < 30 days"
          value={num(expiringSoon.length)}
          hint="core.v_expiring_driver_docs"
          accent="amber"
          icon={<FileWarningIcon className="h-4 w-4" />} />
        
        <StatCard
          label="Unverified documents"
          value={num(unverified.length)}
          hint="Awaiting compliance review"
          accent={unverified.length > 0 ? 'red' : 'default'}
          icon={<ShieldQuestionIcon className="h-4 w-4" />} />
        
      </div>

      <Tabs
        items={[
        { id: 'directory', label: 'Driver directory', count: filtered.length },
        {
          id: 'documents',
          label: 'Document verification & expiry',
          count: unverified.length
        }]
        }
        value={tab}
        onChange={setTab} />
      

      {tab === 'directory' ?
      <Panel bodyClassName="p-0">
          <DataTable
          rows={filtered}
          columns={driverColumns}
          rowKey={(d) => d.id}
          searchValue={(d) => `${d.fullName} ${d.nic} ${d.licenseNo} ${d.phone}`}
          searchPlaceholder="Search name, NIC or license…"
          pageSize={8}
          toolbarLeft={
          <div className="flex items-center gap-2">
                <Select
              aria-label="License class filter"
              value={classFilter}
              onChange={(e) => setClassFilter(e.target.value)}
              className="w-[130px]">
              
                  <option value="ALL">All classes</option>
                  <option value="D">Class D</option>
                  <option value="DE">Class DE</option>
                </Select>
                <Select
              aria-label="Status filter"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-[130px]">
              
                  <option value="ALL">All statuses</option>
                  <option value="ACTIVE">Active</option>
                  <option value="INACTIVE">Inactive</option>
                </Select>
              </div>
          } />
        
        </Panel> :

      <div className="space-y-4">
          <Panel
          title="Expiring within 30 days"
          description="Mirrors core.v_expiring_driver_docs — renew before the license or medical lapses.">
          
            <ul className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
              {expiringDocs.
            filter((d) => daysUntil(d.expiresAt) <= 30).
            map((d) => {
              const days = daysUntil(d.expiresAt);
              return (
                <li
                  key={d.id}
                  className="flex flex-col rounded border border-[#FDE68A] bg-[#FEF3C7] p-3 dark:border-amber-500/30 dark:bg-amber-500/10">
                  
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold text-slate-900 dark:text-slate-100">
                            {d.driverName}
                          </p>
                          <p className="text-xs text-slate-600 dark:text-slate-300">
                            {d.docType.replace(/_/g, ' ')} · {d.docNo}
                          </p>
                        </div>
                        <StatusBadge label={expiryLabel(days)} tone={expiryTone(days)} />
                      </div>
                      <p className="mt-2 text-xs tabular-nums text-slate-600 dark:text-slate-300">
                        Expires {shortDate(d.expiresAt)}
                      </p>
                      <div className="mt-auto pt-3">
                        <Button size="sm" onClick={() => setReviewDoc(d)}>
                          <BadgeCheckIcon className="h-3.5 w-3.5" />
                          Review document
                        </Button>
                      </div>
                    </li>);

            })}
            </ul>
          </Panel>
          <Panel bodyClassName="p-0" title="All driver documents">
            <DataTable
            rows={expiringDocs}
            columns={docColumns}
            rowKey={(d) => d.id}
            searchValue={(d) => `${d.driverName} ${d.docType} ${d.docNo}`}
            searchPlaceholder="Search driver or document…"
            pageSize={8} />
          
          </Panel>
        </div>
      }

      <DriverFormModal
        open={formOpen}
        onClose={() => setFormOpen(false)}
        driver={editing} />
      
      <DocumentReviewModal
        open={Boolean(reviewDoc)}
        onClose={() => setReviewDoc(null)}
        document={reviewDoc}
        onVerify={(id) => setVerification(id, 'VERIFIED')}
        onReject={(id) => setVerification(id, 'REJECTED')} />
      
    </div>);

}