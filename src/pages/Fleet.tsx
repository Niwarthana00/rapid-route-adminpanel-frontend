import React, { useState } from 'react';
import {
  BusFrontIcon,
  ClipboardPlusIcon,
  SnowflakeIcon,
  UserCogIcon,
  WrenchIcon } from
'lucide-react';
import { PageHeader } from '../components/ui/PageHeader';
import { Panel } from '../components/ui/Panel';
import { StatCard } from '../components/ui/StatCard';
import { StatusBadge } from '../components/ui/StatusBadge';
import { Button } from '../components/ui/Button';
import { Column, DataTable } from '../components/ui/DataTable';
import { RowMenu } from '../components/ui/RowMenu';
import { Tabs } from '../components/ui/Tabs';
import { ComplianceMatrix } from '../components/fleet/ComplianceMatrix';
import { ServiceLogModal } from '../components/fleet/ServiceLogModal';
import { AssignmentModal } from '../components/fleet/AssignmentModal';
import { driverAssignments, maintenanceLogs, vehicles } from '../data/fleet';
import { DriverAssignment, MaintenanceLog, Vehicle, VehicleDocType } from '../types/core';
import { daysUntil, lkr, num, shortDate } from '../utils/format';
import { expiryTone } from '../utils/status';

const DOC_TYPES: VehicleDocType[] = [
'REVENUE_LICENSE',
'INSURANCE',
'FITNESS',
'EMISSION',
'ROUTE_PERMIT'];


export function Fleet() {
  const [tab, setTab] = useState('vehicles');
  const [serviceOpen, setServiceOpen] = useState(false);
  const [assignOpen, setAssignOpen] = useState(false);

  const inService = vehicles.filter((v) => v.status === 'IN_SERVICE');
  const down = vehicles.filter(
    (v) => v.status === 'MAINTENANCE' || v.status === 'REPAIR'
  );
  const acCount = vehicles.filter((v) => v.isAc).length;

  const vehicleColumns: Column<Vehicle>[] = [
  {
    key: 'reg',
    header: 'Registration',
    alwaysVisible: true,
    sortValue: (v) => v.registrationNo,
    render: (v) =>
    <div>
          <p className="font-semibold tabular-nums text-slate-900 dark:text-slate-100">
            {v.registrationNo}
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400">{v.depot}</p>
        </div>

  },
  {
    key: 'model',
    header: 'Make & model',
    sortValue: (v) => `${v.make} ${v.model}`,
    render: (v) =>
    <div>
          <p className="text-slate-800 dark:text-slate-200">
            {v.make} {v.model}
          </p>
          <p className="text-xs tabular-nums text-slate-500">{v.year}</p>
        </div>

  },
  {
    key: 'seats',
    header: 'Seats',
    align: 'right',
    sortValue: (v) => v.seatingCapacity,
    render: (v) => <span className="tabular-nums">{v.seatingCapacity}</span>
  },
  {
    key: 'fuel',
    header: 'Fuel',
    sortValue: (v) => v.fuelType,
    render: (v) =>
    <span className="rounded border border-slate-200 bg-slate-50 px-1.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
          {v.fuelType}
        </span>

  },
  {
    key: 'ac',
    header: 'AC',
    align: 'center',
    sortValue: (v) => v.isAc ? 1 : 0,
    render: (v) =>
    v.isAc ?
    <StatusBadge label="AC" tone="info" icon={<SnowflakeIcon className="h-3 w-3" />} /> :

    <span className="text-xs text-slate-400">Non-AC</span>

  },
  {
    key: 'odo',
    header: 'Odometer',
    align: 'right',
    sortValue: (v) => v.odometerKm,
    render: (v) =>
    <span className="tabular-nums text-slate-700 dark:text-slate-300">
          {num(v.odometerKm)} km
        </span>

  },
  {
    key: 'compliance',
    header: 'Compliance',
    render: (v) => {
      const soonest = DOC_TYPES.map((d) => ({
        doc: d,
        days: daysUntil(v.compliance[d])
      })).sort((a, b) => a.days - b.days)[0];
      return (
        <StatusBadge
          label={`${soonest.doc.replace(/_/g, ' ')} ${soonest.days < 0 ? 'expired' : `${soonest.days}d`}`}
          tone={expiryTone(soonest.days)} />);


    }
  },
  {
    key: 'status',
    header: 'Status',
    sortValue: (v) => v.status,
    render: (v) => <StatusBadge label={v.status} />
  },
  {
    key: 'actions',
    header: '',
    align: 'right',
    alwaysVisible: true,
    render: () =>
    <RowMenu
      actions={[
      { label: 'Log service & repair', onSelect: () => setServiceOpen(true) },
      { label: 'Assign driver', onSelect: () => setAssignOpen(true) },
      { label: 'View compliance matrix', onSelect: () => setTab('compliance') },
      { label: 'Retire vehicle', onSelect: () => undefined, destructive: true }]
      } />


  }];


  const logColumns: Column<MaintenanceLog>[] = [
  {
    key: 'date',
    header: 'Service date',
    alwaysVisible: true,
    sortValue: (l) => l.serviceDate,
    render: (l) => <span className="tabular-nums">{shortDate(l.serviceDate)}</span>
  },
  {
    key: 'bus',
    header: 'Bus',
    sortValue: (l) => l.registrationNo,
    render: (l) =>
    <span className="font-semibold tabular-nums text-slate-900 dark:text-slate-100">
          {l.registrationNo}
        </span>

  },
  {
    key: 'type',
    header: 'Type',
    sortValue: (l) => l.type,
    render: (l) => <StatusBadge label={l.type} />
  },
  {
    key: 'odo',
    header: 'Odometer',
    align: 'right',
    sortValue: (l) => l.odometerKm,
    render: (l) => <span className="tabular-nums">{num(l.odometerKm)} km</span>
  },
  {
    key: 'cost',
    header: 'Cost',
    align: 'right',
    sortValue: (l) => l.costLkr,
    render: (l) =>
    <span className="font-semibold tabular-nums text-slate-900 dark:text-slate-100">
          {lkr(l.costLkr)}
        </span>

  },
  { key: 'by', header: 'Performed by', render: (l) => l.performedBy },
  {
    key: 'next',
    header: 'Next service',
    sortValue: (l) => l.nextServiceDate,
    render: (l) =>
    <span className="tabular-nums text-slate-600 dark:text-slate-400">
          {shortDate(l.nextServiceDate)}
        </span>

  },
  {
    key: 'notes',
    header: 'Notes',
    render: (l) =>
    <span className="block max-w-[260px] truncate text-xs text-slate-500 dark:text-slate-400">
          {l.notes}
        </span>

  }];


  const assignmentColumns: Column<DriverAssignment>[] = [
  {
    key: 'driver',
    header: 'Driver',
    alwaysVisible: true,
    sortValue: (a) => a.driverName,
    render: (a) =>
    <div>
          <p className="font-semibold text-slate-900 dark:text-slate-100">
            {a.driverName}
          </p>
          <p className="text-xs text-slate-500">{a.driverId}</p>
        </div>

  },
  {
    key: 'vehicle',
    header: 'Vehicle',
    sortValue: (a) => a.registrationNo,
    render: (a) => <span className="tabular-nums">{a.registrationNo}</span>
  },
  {
    key: 'from',
    header: 'From',
    sortValue: (a) => a.assignedFrom,
    render: (a) => <span className="tabular-nums">{shortDate(a.assignedFrom)}</span>
  },
  {
    key: 'to',
    header: 'To',
    render: (a) =>
    a.assignedTo ?
    <span className="tabular-nums">{shortDate(a.assignedTo)}</span> :

    <span className="text-slate-400">Open-ended</span>

  },
  {
    key: 'current',
    header: 'Roster',
    render: (a) =>
    <StatusBadge
      label={a.isCurrent ? 'CURRENT' : 'HISTORIC'}
      tone={a.isCurrent ? 'success' : 'neutral'} />


  }];


  return (
    <div className="space-y-6">
      <PageHeader
        title="Fleet & Vehicle Maintenance"
        subtitle="core.vehicles master registry with statutory document tracking, workshop history and driver rosters."
        actions={
        <>
            <Button onClick={() => setAssignOpen(true)}>
              <UserCogIcon className="h-4 w-4" />
              Assign driver
            </Button>
            <Button variant="primary" onClick={() => setServiceOpen(true)}>
              <ClipboardPlusIcon className="h-4 w-4" />
              Log service & repair
            </Button>
          </>
        } />
      

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Total buses"
          value={num(vehicles.length)}
          hint={`${vehicles.filter((v) => v.status === 'RETIRED').length} retired`}
          icon={<BusFrontIcon className="h-4 w-4" />} />
        
        <StatCard
          label="In service"
          value={num(inService.length)}
          hint={`${Math.round(inService.length / vehicles.length * 100)}% of fleet available`}
          live />
        
        <StatCard
          label="Maintenance / repair"
          value={num(down.length)}
          hint="Off-road, awaiting workshop clearance"
          accent="amber"
          icon={<WrenchIcon className="h-4 w-4" />} />
        
        <StatCard
          label="AC vs non-AC"
          value={`${acCount} / ${vehicles.length - acCount}`}
          hint="AC coaches carry a fare surcharge"
          icon={<SnowflakeIcon className="h-4 w-4" />} />
        
      </div>

      <Tabs
        items={[
        { id: 'vehicles', label: 'Vehicles master', count: vehicles.length },
        { id: 'compliance', label: 'Document compliance matrix' },
        { id: 'logs', label: 'Maintenance & fuel logs', count: maintenanceLogs.length },
        { id: 'roster', label: 'Assignment roster', count: driverAssignments.length }]
        }
        value={tab}
        onChange={setTab} />
      

      {tab === 'vehicles' &&
      <Panel bodyClassName="p-0">
          <DataTable
          rows={vehicles}
          columns={vehicleColumns}
          rowKey={(v) => v.id}
          searchValue={(v) =>
          `${v.registrationNo} ${v.make} ${v.model} ${v.fuelType} ${v.depot} ${v.status}`
          }
          searchPlaceholder="Search registration, model, depot…"
          pageSize={8} />
        
        </Panel>
      }

      {tab === 'compliance' &&
      <Panel
        title="Vehicle document compliance matrix"
        description="Revenue license, insurance, fitness, emission and route permit expiry per vehicle."
        bodyClassName="p-0">
        
          <ComplianceMatrix />
        </Panel>
      }

      {tab === 'logs' &&
      <Panel bodyClassName="p-0" title="Maintenance & fuel logs">
          <DataTable
          rows={maintenanceLogs}
          columns={logColumns}
          rowKey={(l) => l.id}
          searchValue={(l) => `${l.registrationNo} ${l.type} ${l.performedBy} ${l.notes}`}
          searchPlaceholder="Search bus, workshop or work notes…"
          pageSize={8} />
        
        </Panel>
      }

      {tab === 'roster' &&
      <Panel bodyClassName="p-0" title="Driver–bus assignment roster">
          <DataTable
          rows={driverAssignments}
          columns={assignmentColumns}
          rowKey={(a) => a.id}
          searchValue={(a) => `${a.driverName} ${a.registrationNo}`}
          searchPlaceholder="Search driver or vehicle…"
          pageSize={8} />
        
        </Panel>
      }

      <ServiceLogModal open={serviceOpen} onClose={() => setServiceOpen(false)} />
      <AssignmentModal open={assignOpen} onClose={() => setAssignOpen(false)} />
    </div>);

}