import React, { useEffect, useState } from 'react';
import {
  BusFrontIcon,
  ClipboardPlusIcon,
  SnowflakeIcon,
  UserCogIcon,
  WrenchIcon,
} from 'lucide-react';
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
import { Driver, DriverAssignment, MaintenanceLog, Vehicle, VehicleDocType } from '../types/core';
import { fleetApi, driversApi } from '../services/api';
import { daysUntil, lkr, num, shortDate } from '../utils/format';
import { expiryTone } from '../utils/status';

const DOC_TYPES: VehicleDocType[] = [
  'REVENUE_LICENSE',
  'INSURANCE',
  'FITNESS',
  'EMISSION',
  'ROUTE_PERMIT',
];

export function Fleet() {
  const [tab, setTab] = useState('vehicles');
  const [serviceOpen, setServiceOpen] = useState(false);
  const [assignOpen, setAssignOpen] = useState(false);

  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [drivers, setDrivers] = useState<Driver[]>([]);
  const [maintenanceLogs, setMaintenanceLogs] = useState<MaintenanceLog[]>([]);
  const [driverAssignments, setDriverAssignments] = useState<DriverAssignment[]>([]);

  const loadFleetData = async () => {
    try {
      const [vehRes, logsRes, assignRes, dvrRes] = await Promise.all([
        fleetApi.getVehicles(),
        fleetApi.getMaintenanceLogs(),
        fleetApi.getDriverAssignments(),
        driversApi.getDrivers(),
      ]);
      setVehicles(vehRes);
      setMaintenanceLogs(logsRes);
      setDriverAssignments(assignRes);
      setDrivers(dvrRes);
    } catch (err) {
      console.error('Error loading fleet data:', err);
    }
  };

  useEffect(() => {
    loadFleetData();
  }, []);

  const inService = vehicles.filter((v) => v.status === 'IN_SERVICE');
  const down = vehicles.filter(
    (v) => v.status === 'MAINTENANCE' || v.status === 'REPAIR'
  );
  const acCount = vehicles.filter((v) => v.isAc).length;

  const handleCreateServiceLog = async (log: Partial<MaintenanceLog>) => {
    try {
      await fleetApi.createMaintenanceLog(log);
      setServiceOpen(false);
      loadFleetData();
    } catch (err) {
      console.error('Failed to create maintenance log:', err);
    }
  };

  const vehicleColumns: Column<Vehicle>[] = [
    {
      key: 'reg',
      header: 'Registration',
      alwaysVisible: true,
      sortValue: (v) => v.registrationNo,
      render: (v) => (
        <div>
          <p className="font-semibold tabular-nums text-slate-900 dark:text-slate-100">
            {v.registrationNo}
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400">{v.depot}</p>
        </div>
      ),
    },
    {
      key: 'model',
      header: 'Make & model',
      sortValue: (v) => `${v.make} ${v.model}`,
      render: (v) => (
        <div>
          <p className="text-slate-800 dark:text-slate-200">
            {v.make} {v.model}
          </p>
          <p className="text-xs tabular-nums text-slate-500">{v.year}</p>
        </div>
      ),
    },
    {
      key: 'seats',
      header: 'Seats',
      align: 'right',
      sortValue: (v) => v.seatingCapacity,
      render: (v) => <span className="tabular-nums">{v.seatingCapacity}</span>,
    },
    {
      key: 'fuel',
      header: 'Fuel',
      sortValue: (v) => v.fuelType,
      render: (v) => (
        <span className="rounded border border-slate-200 bg-slate-50 px-1.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
          {v.fuelType}
        </span>
      ),
    },
    {
      key: 'ac',
      header: 'AC',
      align: 'center',
      sortValue: (v) => (v.isAc ? 1 : 0),
      render: (v) =>
        v.isAc ? (
          <StatusBadge label="AC" tone="info" icon={<SnowflakeIcon className="h-3 w-3" />} />
        ) : (
          <span className="text-xs text-slate-400">Non-AC</span>
        ),
    },
    {
      key: 'odo',
      header: 'Odometer',
      align: 'right',
      sortValue: (v) => v.odometerKm,
      render: (v) => <span className="tabular-nums">{num(v.odometerKm)} km</span>,
    },
    {
      key: 'compliance',
      header: 'Compliance expiring soonest',
      render: (v) => {
        const sorted = Object.entries(v.compliance || {})
          .map(([doc, dt]) => ({ doc: doc as VehicleDocType, dt, days: daysUntil(dt) }))
          .sort((a, b) => a.days - b.days);
        const soonest = sorted[0];
        if (!soonest) return <span className="text-xs text-slate-400">N/A</span>;
        const tone = expiryTone(soonest.days);
        return (
          <div className="text-xs">
            <p className="font-semibold text-slate-800 dark:text-slate-200">
              {soonest.doc.replace('_', ' ')}
            </p>
            <p
              className={`tabular-nums ${
                tone === 'danger'
                  ? 'text-red-600 dark:text-red-400 font-semibold'
                  : tone === 'warning'
                  ? 'text-amber-600 dark:text-amber-400'
                  : 'text-slate-500 dark:text-slate-400'
              }`}>
              {shortDate(soonest.dt)} ({soonest.days}d)
            </p>
          </div>
        );
      },
    },
    {
      key: 'status',
      header: 'Status',
      sortValue: (v) => v.status,
      render: (v) => <StatusBadge label={v.status} />,
    },
    {
      key: 'actions',
      header: '',
      align: 'right',
      render: () => (
        <RowMenu
          items={[
            {
              label: 'Log maintenance',
              icon: <WrenchIcon className="h-4 w-4" />,
              onClick: () => setServiceOpen(true),
            },
            {
              label: 'Reassign driver',
              icon: <UserCogIcon className="h-4 w-4" />,
              onClick: () => setAssignOpen(true),
            },
          ]}
        />
      ),
    },
  ];

  const logColumns: Column<MaintenanceLog>[] = [
    {
      key: 'reg',
      header: 'Vehicle',
      alwaysVisible: true,
      sortValue: (m) => m.registrationNo,
      render: (m) => (
        <div>
          <p className="font-semibold tabular-nums text-slate-900 dark:text-slate-100">
            {m.registrationNo}
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400">{m.vehicleId}</p>
        </div>
      ),
    },
    {
      key: 'type',
      header: 'Service type',
      sortValue: (m) => m.type,
      render: (m) => <StatusBadge label={m.type} />,
    },
    {
      key: 'date',
      header: 'Service date',
      sortValue: (m) => m.serviceDate,
      render: (m) => <span className="tabular-nums">{shortDate(m.serviceDate)}</span>,
    },
    {
      key: 'odo',
      header: 'Odometer',
      align: 'right',
      sortValue: (m) => m.odometerKm,
      render: (m) => <span className="tabular-nums">{num(m.odometerKm)} km</span>,
    },
    {
      key: 'cost',
      header: 'Cost',
      align: 'right',
      sortValue: (m) => m.costLkr,
      render: (m) => (
        <span className="font-semibold tabular-nums text-slate-900 dark:text-slate-100">
          {lkr(m.costLkr)}
        </span>
      ),
    },
    {
      key: 'vendor',
      header: 'Performed by',
      sortValue: (m) => m.performedBy,
      render: (m) => m.performedBy,
    },
    {
      key: 'next',
      header: 'Next service due',
      sortValue: (m) => m.nextServiceDate,
      render: (m) => (
        <span className="tabular-nums text-slate-600 dark:text-slate-300">
          {shortDate(m.nextServiceDate)}
        </span>
      ),
    },
    {
      key: 'notes',
      header: 'Work notes',
      render: (m) => <span className="text-xs text-slate-500">{m.notes}</span>,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Fleet & Vehicle Maintenance Master"
        subtitle="National registration, seating capacity, AC/non-AC status, document compliance matrix and workshop logs."
        actions={
          <>
            <Button onClick={() => setAssignOpen(true)}>
              <UserCogIcon className="h-4 w-4" />
              Assign driver
            </Button>
            <Button variant="primary" onClick={() => setServiceOpen(true)}>
              <ClipboardPlusIcon className="h-4 w-4" />
              Log maintenance
            </Button>
          </>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Total registered fleet"
          value={num(vehicles.length)}
          hint={`${acCount} Air-Conditioned · ${vehicles.length - acCount} Standard`}
          icon={<BusFrontIcon className="h-4 w-4" />}
        />
        <StatCard
          label="Vehicles in active service"
          value={num(inService.length)}
          hint={`${vehicles.length > 0 ? Math.round((inService.length / vehicles.length) * 100) : 0}% fleet availability`}
          live
          icon={<BusFrontIcon className="h-4 w-4" />}
        />
        <StatCard
          label="Under maintenance / repair"
          value={num(down.length)}
          hint="Depot and third-party workshops"
          accent="amber"
          icon={<WrenchIcon className="h-4 w-4" />}
        />
        <StatCard
          label="Monthly maintenance spend"
          value={lkr(
            maintenanceLogs.reduce((acc, m) => acc + (m.costLkr || 0), 0),
            true
          )}
          hint={`${maintenanceLogs.length} work orders completed`}
          icon={<WrenchIcon className="h-4 w-4" />}
        />
      </div>

      <Panel bodyClassName="p-0">
        <div className="border-b border-slate-200 px-4 py-3 dark:border-slate-800">
          <Tabs
            active={tab}
            onChange={setTab}
            tabs={[
              { id: 'vehicles', label: 'Vehicle Inventory', count: vehicles.length },
              { id: 'compliance', label: 'Compliance & Permits Matrix' },
              { id: 'logs', label: 'Maintenance & Service Logs', count: maintenanceLogs.length },
            ]}
          />
        </div>

        {tab === 'vehicles' ? (
          <DataTable
            rows={vehicles}
            columns={vehicleColumns}
            rowKey={(v) => v.id}
            searchValue={(v) => `${v.registrationNo} ${v.make} ${v.model} ${v.depot} ${v.fuelType}`}
            searchPlaceholder="Search vehicles by registration, model, depot…"
            pageSize={10}
          />
        ) : tab === 'compliance' ? (
          <ComplianceMatrix vehicles={vehicles} docTypes={DOC_TYPES} />
        ) : (
          <DataTable
            rows={maintenanceLogs}
            columns={logColumns}
            rowKey={(m) => m.id}
            searchValue={(m) => `${m.registrationNo} ${m.performedBy} ${m.type} ${m.notes}`}
            searchPlaceholder="Search maintenance work orders…"
            pageSize={10}
          />
        )}
      </Panel>

      <ServiceLogModal
        open={serviceOpen}
        onClose={() => setServiceOpen(false)}
        vehicles={vehicles}
        onSave={handleCreateServiceLog}
      />

      <AssignmentModal
        open={assignOpen}
        onClose={() => setAssignOpen(false)}
        drivers={drivers}
        vehicles={vehicles}
      />
    </div>
  );
}