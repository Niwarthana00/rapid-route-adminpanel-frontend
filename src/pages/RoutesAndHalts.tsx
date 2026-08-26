import React, { useState } from 'react';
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
import { halts, routes } from '../data/routes';
import { Halt, TransitRoute } from '../types/core';
import { cn } from '../utils/cn';

export function RoutesAndHalts() {
  const [tab, setTab] = useState('routes');
  const [selectedId, setSelectedId] = useState(routes[0].id);
  const [activeMap, setActiveMap] = useState<Record<string, boolean>>(
    Object.fromEntries(routes.map((r) => [r.id, r.isActive]))
  );
  const [routeModal, setRouteModal] = useState<{open: boolean;route: TransitRoute | null;}>(
    { open: false, route: null }
  );
  const [haltModal, setHaltModal] = useState(false);

  const selected = routes.find((r) => r.id === selectedId) ?? routes[0];

  const haltColumns: Column<Halt>[] = [
  {
    key: 'name',
    header: 'Halt',
    alwaysVisible: true,
    sortValue: (h) => h.name,
    render: (h) =>
    <div>
          <p className="font-semibold text-slate-900 dark:text-slate-100">{h.name}</p>
          <p className="text-xs text-slate-500 dark:text-slate-400">{h.id}</p>
        </div>

  },
  { key: 'district', header: 'District', sortValue: (h) => h.district, render: (h) => h.district },
  { key: 'province', header: 'Province', sortValue: (h) => h.province, render: (h) => h.province },
  {
    key: 'address',
    header: 'Address',
    render: (h) =>
    <span className="block max-w-[280px] truncate text-slate-600 dark:text-slate-400">
          {h.address}
        </span>

  },
  {
    key: 'coords',
    header: 'Coordinates',
    align: 'right',
    render: (h) =>
    <span className="font-mono text-xs tabular-nums text-slate-600 dark:text-slate-400">
          {h.lat.toFixed(4)}, {h.lng.toFixed(4)}
        </span>

  },
  {
    key: 'terminal',
    header: 'Type',
    sortValue: (h) => h.isTerminal ? 0 : 1,
    render: (h) =>
    h.isTerminal ?
    <StatusBadge label="TERMINAL" tone="info" /> :

    <span className="text-xs text-slate-400">Wayside halt</span>

  }];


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
        } />
      

      <Tabs
        items={[
        { id: 'routes', label: 'Route explorer', count: routes.length },
        { id: 'halts', label: 'Halts management', count: halts.length }]
        }
        value={tab}
        onChange={setTab} />
      

      {tab === 'routes' ?
      <div className="grid gap-4 xl:grid-cols-[380px_1fr]">
          <Panel bodyClassName="p-0" title="Routes" description="Select a route to inspect its halt sequence.">
            <ul className="rr-scroll max-h-[640px] divide-y divide-slate-100 overflow-y-auto dark:divide-slate-800">
              {routes.map((route) => {
              const active = route.id === selected.id;
              return (
                <li key={route.id}>
                    <button
                    type="button"
                    onClick={() => setSelectedId(route.id)}
                    className={cn(
                      'w-full px-4 py-3 text-left transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-600',
                      active ?
                      'bg-blue-50 dark:bg-blue-500/10' :
                      'hover:bg-slate-50 dark:hover:bg-slate-800/50'
                    )}>
                    
                      <div className="flex items-start justify-between gap-3">
                        <span
                        className={cn(
                          'flex h-8 min-w-[32px] items-center justify-center rounded px-1.5 text-sm font-semibold tabular-nums',
                          active ?
                          'bg-blue-600 text-white' :
                          'bg-slate-900 text-white dark:bg-slate-700'
                        )}>
                        
                          {route.routeNumber}
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-semibold text-slate-900 dark:text-slate-100">
                            {route.name}
                          </p>
                          <p className="mt-0.5 flex items-center gap-1 truncate text-xs text-slate-500 dark:text-slate-400">
                            {route.halts[0].haltName}
                            <ArrowRightIcon className="h-3 w-3 shrink-0" />
                            {route.halts[route.halts.length - 1].haltName}
                          </p>
                          <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs tabular-nums text-slate-500 dark:text-slate-400">
                            <span>{route.distanceKm} km</span>
                            <span>{route.durationMinutes} min</span>
                            <span>{route.halts.length} halts</span>
                          </div>
                        </div>
                      </div>
                    </button>
                  </li>);

            })}
            </ul>
          </Panel>

          <Panel
          title={`Route ${selected.routeNumber} — ${selected.name}`}
          description={`${selected.distanceKm} km · ${selected.durationMinutes} min scheduled running time · ${selected.halts.length} halts`}
          actions={
          <div className="flex items-center gap-3">
                <span className="flex items-center gap-2 text-xs font-semibold text-slate-600 dark:text-slate-300">
                  Active
                  <Switch
                checked={activeMap[selected.id]}
                onChange={(next) =>
                setActiveMap((prev) => ({ ...prev, [selected.id]: next }))
                }
                label={`Route ${selected.routeNumber} active`} />
              
                </span>
                <StatusBadge
              label={activeMap[selected.id] ? 'ACTIVE' : 'INACTIVE'}
              tone={activeMap[selected.id] ? 'success' : 'neutral'} />
            
                <Button
              size="sm"
              onClick={() => setRouteModal({ open: true, route: selected })}>
              
                  <RouteIcon className="h-3.5 w-3.5" />
                  Edit route
                </Button>
              </div>
          }>
          
            <HaltSequenceInspector route={selected} />
          </Panel>
        </div> :

      <Panel bodyClassName="p-0" title="Registered halts">
          <DataTable
          rows={halts}
          columns={haltColumns}
          rowKey={(h) => h.id}
          searchValue={(h) => `${h.name} ${h.district} ${h.province} ${h.address}`}
          searchPlaceholder="Search halt, district or address…"
          pageSize={10}
          toolbarRight={
          <Button size="sm" variant="primary" onClick={() => setHaltModal(true)}>
                <MapPinPlusIcon className="h-3.5 w-3.5" />
                New halt
              </Button>
          } />
        
        </Panel>
      }

      <RouteFormModal
        open={routeModal.open}
        route={routeModal.route}
        onClose={() => setRouteModal({ open: false, route: null })} />
      
      <HaltFormModal open={haltModal} onClose={() => setHaltModal(false)} />
    </div>);

}