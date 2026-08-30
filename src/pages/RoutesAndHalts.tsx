import React, { useEffect, useState } from 'react';
import { ArrowRightIcon, MapPinPlusIcon, PlusIcon, RouteIcon } from 'lucide-react';
import { PageHeader } from '../components/ui/PageHeader';
import { Panel } from '../components/ui/Panel';
import { StatusBadge } from '../components/ui/StatusBadge';
import { Button } from '../components/ui/Button';
import { Switch } from '../components/ui/Switch';
import { Tabs } from '../components/ui/Tabs';
import { Column, DataTable } from '../components/ui/DataTable';
import { HaltSequenceInspector } from '../components/routes/HaltSequenceInspector';
import { RouteFormModal } from '../components/routes/RouteFormModal';
import { HaltFormModal } from '../components/routes/HaltFormModal';
import { Halt, TransitRoute } from '../types/core';
import { routesApi } from '../services/api';
import { cn } from '../utils/cn';

export function RoutesAndHalts() {
  const [tab, setTab] = useState('routes');
  const [routes, setRoutes] = useState<TransitRoute[]>([]);
  const [halts, setHalts] = useState<Halt[]>([]);
  const [selectedId, setSelectedId] = useState<string>('');
  const [activeMap, setActiveMap] = useState<Record<string, boolean>>({});
  const [routeModal, setRouteModal] = useState<{ open: boolean; route: TransitRoute | null }>({
    open: false,
    route: null,
  });
  const [haltModal, setHaltModal] = useState(false);

  const loadRoutesData = async () => {
    try {
      const [rList, hList] = await Promise.all([
        routesApi.getRoutes(),
        routesApi.getHalts(),
      ]);
      setRoutes(rList);
      setHalts(hList);
      if (rList.length > 0 && !selectedId) {
        setSelectedId(rList[0].id);
      }
      setActiveMap(Object.fromEntries(rList.map((r) => [r.id, r.isActive])));
    } catch (err) {
      console.error('Error loading routes data:', err);
    }
  };

  useEffect(() => {
    loadRoutesData();
  }, []);

  const selected = routes.find((r) => r.id === selectedId) ?? routes[0];

  const handleSaveRoute = async (route: Partial<TransitRoute>) => {
    try {
      if (routeModal.route) {
        await routesApi.updateRoute(routeModal.route.id, route);
      } else {
        await routesApi.createRoute(route);
      }
      setRouteModal({ open: false, route: null });
      loadRoutesData();
    } catch (err) {
      console.error('Failed to save route:', err);
    }
  };

  const handleSaveHalt = async (halt: Partial<Halt>) => {
    try {
      await routesApi.createHalt(halt);
      setHaltModal(false);
      loadRoutesData();
    } catch (err) {
      console.error('Failed to save halt:', err);
    }
  };

  const toggleRouteStatus = async (id: string, active: boolean) => {
    setActiveMap((prev) => ({ ...prev, [id]: active }));
    try {
      await routesApi.updateRoute(id, { isActive: active });
    } catch (err) {
      console.error('Failed to toggle route active state:', err);
    }
  };

  const haltColumns: Column<Halt>[] = [
    {
      key: 'name',
      header: 'Halt',
      alwaysVisible: true,
      sortValue: (h) => h.name,
      render: (h) => (
        <div>
          <p className="font-semibold text-slate-900 dark:text-slate-100">{h.name}</p>
          <p className="text-xs text-slate-500 dark:text-slate-400">{h.id}</p>
        </div>
      ),
    },
    { key: 'district', header: 'District', sortValue: (h) => h.district, render: (h) => h.district },
    { key: 'province', header: 'Province', sortValue: (h) => h.province, render: (h) => h.province },
    {
      key: 'address',
      header: 'Address',
      render: (h) => (
        <span className="block max-w-[280px] truncate text-slate-600 dark:text-slate-400">
          {h.address}
        </span>
      ),
    },
    {
      key: 'coords',
      header: 'Coordinates',
      align: 'right',
      render: (h) => (
        <span className="font-mono text-xs tabular-nums text-slate-600 dark:text-slate-400">
          {h.lat?.toFixed(4)}, {h.lng?.toFixed(4)}
        </span>
      ),
    },
    {
      key: 'terminal',
      header: 'Type',
      sortValue: (h) => (h.isTerminal ? 0 : 1),
      render: (h) =>
        h.isTerminal ? (
          <StatusBadge label="TERMINAL" tone="info" />
        ) : (
          <span className="text-xs text-slate-400">Wayside halt</span>
        ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Routes, Districts & Geographic Halts"
        subtitle={`${routes.length} registered routes across ${new Set(halts.map((h) => h.district)).size} districts, with ${halts.length} geo-referenced halts.`}
        actions={
          <>
            <Button onClick={() => setHaltModal(true)}>
              <MapPinPlusIcon className="h-4 w-4" />
              Register halt
            </Button>
            <Button
              variant="primary"
              onClick={() => setRouteModal({ open: true, route: null })}>
              <PlusIcon className="h-4 w-4" />
              Create route
            </Button>
          </>
        }
      />

      <Tabs
        active={tab}
        onChange={setTab}
        tabs={[
          { id: 'routes', label: 'Routes & Intermediate Halts', count: routes.length },
          { id: 'halts', label: 'Master Halts Directory', count: halts.length },
        ]}
      />

      {tab === 'routes' ? (
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="space-y-2 lg:col-span-4">
            <p className="px-1 text-xs font-semibold uppercase tracking-wider text-slate-500">
              Transit Route Directory
            </p>
            <ul className="space-y-2">
              {routes.map((route) => {
                const isSel = route.id === selected?.id;
                const isActive = activeMap[route.id] ?? route.isActive;
                return (
                  <li key={route.id}>
                    <div
                      role="button"
                      tabIndex={0}
                      onClick={() => setSelectedId(route.id)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setSelectedId(route.id);
                        }
                      }}
                      className={cn(
                        'flex w-full cursor-pointer items-center justify-between rounded border p-3.5 text-left transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600',
                        isSel
                          ? 'border-blue-600 bg-blue-50/50 dark:border-blue-500 dark:bg-blue-500/10'
                          : 'border-slate-200 bg-white hover:border-slate-300 dark:border-slate-700 dark:bg-slate-900 dark:hover:border-slate-600'
                      )}>
                      <div className="min-w-0 flex-1 pr-3">
                        <div className="flex items-center gap-2">
                          <span className="rounded bg-blue-600 px-1.5 py-0.5 text-xs font-semibold text-white">
                            {route.routeNumber}
                          </span>
                          <span className="truncate text-sm font-semibold text-slate-900 dark:text-slate-100">
                            {route.name}
                          </span>
                        </div>
                        <p className="mt-1 text-xs tabular-nums text-slate-500 dark:text-slate-400">
                          {route.distanceKm} km · ~{route.durationMinutes} mins · {route.halts?.length || 0} halts
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Switch
                          checked={isActive}
                          onChange={(checked) => toggleRouteStatus(route.id, checked)}
                          aria-label={`Toggle route ${route.routeNumber}`}
                        />
                        <ArrowRightIcon
                          className={cn(
                            'h-4 w-4 shrink-0 transition-transform duration-150',
                            isSel ? 'text-blue-600 dark:text-blue-400 translate-x-0.5' : 'text-slate-400'
                          )}
                        />
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="lg:col-span-8">
            {selected ? (
              <Panel
                title={`${selected.routeNumber} — ${selected.name}`}
                description={`${selected.distanceKm} km total corridor distance · ${selected.halts?.length || 0} scheduled halt stops`}
                actions={
                  <Button
                    size="sm"
                    onClick={() => setRouteModal({ open: true, route: selected })}>
                    Edit route geometry
                  </Button>
                }>
                <HaltSequenceInspector route={selected} />
              </Panel>
            ) : (
              <Panel>
                <div className="flex flex-col items-center justify-center py-12 text-center text-slate-500">
                  <RouteIcon className="h-8 w-8 text-slate-400" />
                  <p className="mt-2 text-sm">No route selected</p>
                </div>
              </Panel>
            )}
          </div>
        </div>
      ) : (
        <Panel bodyClassName="p-0">
          <DataTable
            rows={halts}
            columns={haltColumns}
            rowKey={(h) => h.id}
            searchValue={(h) => `${h.name} ${h.district} ${h.province} ${h.address}`}
            searchPlaceholder="Search master halts by name, district, address…"
            pageSize={10}
          />
        </Panel>
      )}

      <RouteFormModal
        open={routeModal.open}
        onClose={() => setRouteModal({ open: false, route: null })}
        initial={routeModal.route}
        halts={halts}
        onSave={handleSaveRoute}
      />

      <HaltFormModal
        open={haltModal}
        onClose={() => setHaltModal(false)}
        onSave={handleSaveHalt}
      />
    </div>
  );
}