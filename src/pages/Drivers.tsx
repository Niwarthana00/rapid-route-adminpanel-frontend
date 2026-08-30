import React, { useEffect, useMemo, useState } from 'react';
import {
  BadgeCheckIcon,
  FileWarningIcon,
  PencilIcon,
  PlusIcon,
  ShieldQuestionIcon,
  UserCheckIcon,
  UsersRoundIcon,
} from 'lucide-react';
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
import { Driver, DriverDocument } from '../types/core';
import { driversApi } from '../services/api';
import { daysUntil, num, shortDate } from '../utils/format';
import { expiryLabel, expiryTone } from '../utils/status';

export function Drivers() {
  const [tab, setTab] = useState('directory');
  const [classFilter, setClassFilter] = useState('ALL');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<Driver | null>(null);
  const [drivers, setDrivers] = useState<Driver[]>([]);
  const [docs, setDocs] = useState<DriverDocument[]>([]);
  const [reviewDoc, setReviewDoc] = useState<DriverDocument | null>(null);

  const loadDriversData = async (query = searchQuery, status = statusFilter) => {
    try {
      const [dvrList, docList] = await Promise.all([
        driversApi.getDrivers({
          search: query.trim() || undefined,
          status: status === 'ALL' ? undefined : status,
        }),
        driversApi.getDocuments(),
      ]);
      setDrivers(dvrList);
      setDocs(docList);
    } catch (err) {
      console.error('Error fetching drivers:', err);
    }
  };

  useEffect(() => {
    const handler = setTimeout(() => {
      loadDriversData(searchQuery, statusFilter);
    }, 300);
    return () => clearTimeout(handler);
  }, [searchQuery, statusFilter]);

  const expiringSoon = drivers.filter((d) => {
    const days = daysUntil(d.licenseExpiry);
    return days >= 0 && days <= 30;
  });
  const unverified = docs.filter((d) => d.verification === 'PENDING');

  const filtered = useMemo(
    () =>
      drivers.filter(
        (d) =>
          (classFilter === 'ALL' || d.licenseClass === classFilter) &&
          (statusFilter === 'ALL' || d.status === statusFilter)
      ),
    [drivers, classFilter, statusFilter]
  );

  const openEdit = (driver: Driver) => {
    setEditing(driver);
    setFormOpen(true);
  };

  const handleSaveDriver = async (saved: Driver) => {
    try {
      if (editing) {
        await driversApi.updateDriver(editing.id, saved);
      } else {
        await driversApi.createDriver(saved);
      }
      setFormOpen(false);
      setEditing(null);
      loadDriversData();
    } catch (err) {
      console.error('Failed to save driver:', err);
    }
  };

  const handleDeleteDriver = async (id: string) => {
    if (!confirm('Are you sure you want to deactivate this driver?')) return;
    try {
      await driversApi.deleteDriver(id);
      loadDriversData();
    } catch (err) {
      console.error('Failed to delete driver:', err);
    }
  };

  const handleSetVerification = async (id: string, verification: 'VERIFIED' | 'REJECTED') => {
    try {
      await driversApi.verifyDocument(id, verification, 'admin@rapidroute.lk');
      setDocs((prev) =>
        prev.map((d) =>
          d.id === id
            ? {
                ...d,
                verification,
                verifiedBy: 'admin@rapidroute.lk',
                verifiedAt: new Date().toISOString(),
              }
            : d
        )
      );
    } catch (err) {
      console.error('Failed to verify document:', err);
    }
  };

  const driverColumns: Column<Driver>[] = [
    {
      key: 'name',
      header: 'Driver',
      alwaysVisible: true,
      sortValue: (d) => d.fullName,
      render: (d) => (
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded bg-slate-900 text-[11px] font-semibold text-white dark:bg-slate-700">
            {d.avatar || d.fullName?.split(' ').map((n) => n[0]).join('').slice(0, 2)}
          </span>
          <div className="min-w-0">
            <p className="truncate font-semibold text-slate-900 dark:text-slate-100">
              {d.fullName}
            </p>
            <p className="truncate text-xs text-slate-500 dark:text-slate-400">{d.id}</p>
          </div>
        </div>
      ),
    },
    {
      key: 'nic',
      header: 'NIC',
      sortValue: (d) => d.nic,
      render: (d) => <span className="font-mono text-xs tabular-nums">{d.nic}</span>,
    },
    {
      key: 'license',
      header: 'License',
      sortValue: (d) => d.licenseNo,
      render: (d) => (
        <div>
          <p className="font-mono text-xs tabular-nums font-medium text-slate-900 dark:text-slate-100">
            {d.licenseNo}
          </p>
          <p className="text-[11px] text-slate-500">Class {d.licenseClass}</p>
        </div>
      ),
    },
    {
      key: 'expiry',
      header: 'License expiry',
      sortValue: (d) => d.licenseExpiry,
      render: (d) => {
        const days = daysUntil(d.licenseExpiry);
        return (
          <div>
            <p className="tabular-nums text-slate-700 dark:text-slate-300">
              {shortDate(d.licenseExpiry)}
            </p>
            <span
              className={`inline-block text-[11px] font-medium ${
                expiryTone(days) === 'danger'
                  ? 'text-red-600 dark:text-red-400'
                  : expiryTone(days) === 'warning'
                  ? 'text-amber-600 dark:text-amber-400'
                  : 'text-slate-500 dark:text-slate-400'
              }`}>
              {expiryLabel(days)}
            </span>
          </div>
        );
      },
    },
    {
      key: 'phone',
      header: 'Phone',
      sortValue: (d) => d.phone,
      render: (d) => <span className="tabular-nums text-slate-600 dark:text-slate-300">{d.phone}</span>,
    },
    {
      key: 'vehicle',
      header: 'Assigned bus',
      sortValue: (d) => d.assignedVehicle ?? '',
      render: (d) =>
        d.assignedVehicle ? (
          <span className="rounded border border-slate-200 bg-slate-50 px-2 py-0.5 text-xs font-semibold tabular-nums text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
            {d.assignedVehicle}
          </span>
        ) : (
          <span className="text-xs text-slate-400">Standby / Unassigned</span>
        ),
    },
    {
      key: 'duty',
      header: 'Duty state',
      sortValue: (d) => (d.onDuty ? 1 : 0),
      render: (d) => (
        <span
          className={`inline-flex items-center gap-1 text-xs font-semibold ${
            d.onDuty ? 'text-blue-600 dark:text-blue-400' : 'text-slate-500'
          }`}>
          <span
            className={`h-2 w-2 rounded-full ${
              d.onDuty ? 'bg-blue-600' : 'bg-slate-300 dark:bg-slate-600'
            }`}
          />
          {d.onDuty ? 'On duty' : 'Off duty'}
        </span>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      sortValue: (d) => d.status,
      render: (d) => <StatusBadge label={d.status} />,
    },
    {
      key: 'actions',
      header: '',
      align: 'right',
      render: (d) => (
        <RowMenu
          items={[
            {
              label: 'Edit driver',
              icon: <PencilIcon className="h-4 w-4" />,
              onClick: () => openEdit(d),
            },
            {
              label: 'Deactivate driver',
              tone: 'danger',
              onClick: () => handleDeleteDriver(d.id),
            },
          ]}
        />
      ),
    },
  ];

  const docColumns: Column<DriverDocument>[] = [
    {
      key: 'driver',
      header: 'Driver',
      alwaysVisible: true,
      sortValue: (d) => d.driverName,
      render: (d) => (
        <div>
          <p className="font-semibold text-slate-900 dark:text-slate-100">{d.driverName}</p>
          <p className="text-xs text-slate-500 dark:text-slate-400">{d.driverId}</p>
        </div>
      ),
    },
    {
      key: 'docType',
      header: 'Document type',
      sortValue: (d) => d.docType,
      render: (d) => (
        <span className="rounded bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300">
          {d.docType?.replace('_', ' ')}
        </span>
      ),
    },
    {
      key: 'docNo',
      header: 'Document ref #',
      sortValue: (d) => d.docNo || d.id,
      render: (d) => (
        <span className="font-mono text-xs tabular-nums">
          {d.docNo || (d as any).doc_no || (d as any).filePath?.split('/').pop() || `DOC-${d.id.slice(0, 8).toUpperCase()}`}
        </span>
      ),
    },
    {
      key: 'validity',
      header: 'Validity range',
      sortValue: (d) => d.expiresAt,
      render: (d) => (
        <div className="text-xs text-slate-600 dark:text-slate-400">
          <p className="tabular-nums">Issued: {shortDate(d.issuedAt)}</p>
          <p className="tabular-nums">Expires: {shortDate(d.expiresAt)}</p>
        </div>
      ),
    },
    {
      key: 'verification',
      header: 'Verification state',
      sortValue: (d) => d.verification,
      render: (d) => <StatusBadge label={d.verification} />,
    },
    {
      key: 'actions',
      header: 'Audit & Actions',
      align: 'right',
      render: (d) => (
        <div className="flex items-center justify-end gap-2">
          {d.verification === 'PENDING' ? (
            <>
              <Button size="sm" variant="secondary" onClick={() => setReviewDoc(d)}>
                Review
              </Button>
              <Button size="sm" variant="primary" onClick={() => handleSetVerification(d.id, 'VERIFIED')}>
                Verify
              </Button>
            </>
          ) : (
            <span className="text-xs text-slate-500">
              Verified by {d.verifiedBy ? d.verifiedBy.split('@')[0] : 'admin'}
            </span>
          )}
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Driver Management & Compliance"
        subtitle="National transit compliance, license expiry monitoring, driving permits and document verification ledger."
        actions={
          <Button
            variant="primary"
            onClick={() => {
              setEditing(null);
              setFormOpen(true);
            }}>
            <PlusIcon className="h-4 w-4" />
            Add new driver
          </Button>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Total active drivers"
          value={num(drivers.filter((d) => d.status === 'ACTIVE').length)}
          hint={`of ${drivers.length} registered in system`}
          icon={<UsersRoundIcon className="h-4 w-4" />}
        />
        <StatCard
          label="Drivers on active duty"
          value={num(drivers.filter((d) => d.onDuty).length)}
          hint="Currently assigned to live trips"
          live
          icon={<UserCheckIcon className="h-4 w-4" />}
        />
        <StatCard
          label="Pending document verification"
          value={num(unverified.length)}
          hint="NIC, medical & background checks"
          accent="amber"
          icon={<ShieldQuestionIcon className="h-4 w-4" />}
        />
        <StatCard
          label="Licenses expiring in 30 days"
          value={num(expiringSoon.length)}
          hint="Mandatory renewal required"
          accent="red"
          icon={<FileWarningIcon className="h-4 w-4" />}
        />
      </div>

      <Panel bodyClassName="p-0">
        <div className="border-b border-slate-200 px-4 py-3 dark:border-slate-800">
          <Tabs
            active={tab}
            onChange={setTab}
            tabs={[
              { id: 'directory', label: 'Driver Directory', count: drivers.length },
              {
                id: 'documents',
                label: 'Document Verification & Audit',
                count: unverified.length > 0 ? unverified.length : undefined,
              },
            ]}
          />
        </div>

        {tab === 'directory' ? (
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-4 py-3 dark:border-slate-800">
              <div className="flex flex-wrap items-center gap-3">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold text-slate-500">License class:</span>
                  <Select
                    className="w-32"
                    value={classFilter}
                    onChange={(e) => setClassFilter(e.target.value)}>
                    <option value="ALL">All classes</option>
                    <option value="D">Class D (Bus)</option>
                    <option value="DE">Class DE (Articulated)</option>
                  </Select>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold text-slate-500">Status:</span>
                  <Select
                    className="w-32"
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}>
                    <option value="ALL">All states</option>
                    <option value="ACTIVE">Active</option>
                    <option value="INACTIVE">Inactive</option>
                  </Select>
                </div>
              </div>
            </div>
            <DataTable
              rows={filtered}
              columns={driverColumns}
              rowKey={(d) => d.id}
              search={searchQuery}
              onSearchChange={setSearchQuery}
              searchValue={(d) => `${d.fullName} ${d.nic} ${d.licenseNo} ${d.phone} ${d.id}`}
              searchPlaceholder="Search drivers by name, NIC, license…"
              pageSize={10}
            />
          </div>
        ) : (
          <DataTable
            rows={docs}
            columns={docColumns}
            rowKey={(d) => d.id}
            searchValue={(d) => `${d.driverName} ${d.docNo} ${d.docType}`}
            searchPlaceholder="Search document audits…"
            pageSize={10}
          />
        )}
      </Panel>

      <DriverFormModal
        open={formOpen}
        onClose={() => {
          setFormOpen(false);
          setEditing(null);
        }}
        initial={editing}
        onSave={handleSaveDriver}
      />

      <DocumentReviewModal
        doc={reviewDoc}
        onClose={() => setReviewDoc(null)}
        onVerify={(id) => {
          handleSetVerification(id, 'VERIFIED');
          setReviewDoc(null);
        }}
        onReject={(id) => {
          handleSetVerification(id, 'REJECTED');
          setReviewDoc(null);
        }}
      />
    </div>
  );
}