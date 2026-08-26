import React, { useState } from 'react';
import { MapContainer, Marker, Polyline, Popup, TileLayer } from 'react-leaflet';
import L from 'leaflet';
import { LiveBus, liveBuses, routePath } from '../../data/liveFleet';
import { StatusBadge } from '../ui/StatusBadge';
import { pct } from '../../utils/format';

const PIN_COLOR: Record<LiveBus['status'], string> = {
  IN_PROGRESS: '#2563EB',
  DELAYED: '#B91C1C',
  BOARDING: '#B45309',
  DEPARTED: '#0F172A'
};

function busIcon(bus: LiveBus) {
  return L.divIcon({
    className: '',
    iconSize: [34, 34],
    iconAnchor: [17, 17],
    html: `<div style="background:${PIN_COLOR[bus.status]}" class="flex h-[34px] w-[34px] items-center justify-center rounded-full border-2 border-white text-[11px] font-semibold text-white shadow-[0_2px_8px_rgba(15,23,42,0.35)]">${bus.routeNumber}</div>`
  });
}

export function LiveFleetMap() {
  const [focus, setFocus] = useState<LiveBus | null>(null);

  return (
    <div className="relative">
      <div className="h-[420px] w-full overflow-hidden rounded border border-slate-200 dark:border-slate-800">
        <MapContainer
          center={[6.905, 79.902]}
          zoom={11}
          scrollWheelZoom={false}
          style={{ height: '100%', width: '100%' }}
          attributionControl={false}>
          
          <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
          <Polyline
            positions={routePath}
            pathOptions={{ color: '#2563EB', weight: 4, opacity: 0.75 }} />
          
          {liveBuses.map((bus) =>
          <Marker
            key={bus.id}
            position={[bus.lat, bus.lng]}
            icon={busIcon(bus)}
            eventHandlers={{ click: () => setFocus(bus) }}>
            
              <Popup>
                <div className="min-w-[190px] space-y-1.5">
                  <p className="text-sm font-semibold text-slate-900">
                    {bus.registrationNo}
                  </p>
                  <p className="text-xs text-slate-600">{bus.driverName}</p>
                  <dl className="grid grid-cols-2 gap-x-2 gap-y-1 text-xs text-slate-600">
                    <dt>Speed</dt>
                    <dd className="text-right font-semibold tabular-nums text-slate-900">
                      {bus.speedKmh} km/h
                    </dd>
                    <dt>Halt</dt>
                    <dd className="text-right font-semibold tabular-nums text-slate-900">
                      {bus.currentHaltIndex} / {bus.totalHalts}
                    </dd>
                    <dt>Occupancy</dt>
                    <dd className="text-right font-semibold tabular-nums text-slate-900">
                      {bus.occupancy}/{bus.capacity}
                    </dd>
                  </dl>
                  <p className="text-xs text-slate-500">{bus.currentHaltName}</p>
                </div>
              </Popup>
            </Marker>
          )}
        </MapContainer>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2">
        {(
        [
        ['IN_PROGRESS', 'In progress'],
        ['DELAYED', 'Delayed'],
        ['BOARDING', 'Boarding'],
        ['DEPARTED', 'Departed']] as
        [LiveBus['status'], string][]).
        map(([status, label]) =>
        <span
          key={status}
          className="inline-flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
          
            <span
            className="h-2.5 w-2.5 rounded-full"
            style={{ backgroundColor: PIN_COLOR[status] }} />
          
            {label}
          </span>
        )}
        {focus &&
        <span className="ml-auto inline-flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
            Selected
            <span className="font-semibold text-slate-800 dark:text-slate-100">
              {focus.registrationNo}
            </span>
            <StatusBadge label={focus.status} />
            <span className="tabular-nums">
              {pct(focus.occupancy / focus.capacity * 100, 0)} full
            </span>
          </span>
        }
      </div>
    </div>);

}