import React from 'react';
import { CircleDotIcon, FlagIcon, MapPinIcon } from 'lucide-react';
import { MapContainer, Marker, Polyline, Popup, TileLayer } from 'react-leaflet';
import L from 'leaflet';
import { TransitRoute } from '../../types/core';

const haltIcon = (label: number) =>
  L.divIcon({
    className: '',
    iconSize: [22, 22],
    iconAnchor: [11, 11],
    html: `<div class="flex h-[22px] w-[22px] items-center justify-center rounded-full border-2 border-white bg-slate-900 text-[10px] font-semibold text-white shadow-[0_2px_6px_rgba(15,23,42,0.35)]">${label}</div>`,
  });

export function HaltSequenceInspector({ route }: { route?: TransitRoute }) {
  if (!route) {
    return (
      <div className="p-8 text-center text-sm text-slate-500">
        Please select a route to inspect its halts.
      </div>
    );
  }

  const rawHalts = Array.isArray(route.halts) ? route.halts : [];
  const points = rawHalts.filter(
    (h) => h && typeof (h as any).lat === 'number' && typeof (h as any).lng === 'number'
  ) as any[];

  const center: [number, number] =
    points.length > 0
      ? [
          points.reduce((s, p) => s + (p.lat || 0), 0) / points.length,
          points.reduce((s, p) => s + (p.lng || 0), 0) / points.length,
        ]
      : [6.905, 79.902];

  const safeCenter: [number, number] =
    isNaN(center[0]) || isNaN(center[1]) ? [6.905, 79.902] : center;

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <ol className="relative space-y-0">
        {rawHalts.map((point, idx) => {
          const last = idx === rawHalts.length - 1;
          return (
            <li key={point.haltId || idx} className="relative flex gap-3 pb-5 last:pb-0">
              {!last && (
                <span
                  className="absolute left-[13px] top-7 h-full w-0.5 bg-slate-200 dark:bg-slate-700"
                  aria-hidden="true"
                />
              )}
              <span className="relative z-[1] flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white text-[11px] font-semibold tabular-nums text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200">
                {idx === 0 ? (
                  <CircleDotIcon className="h-3.5 w-3.5 text-blue-600" />
                ) : last ? (
                  <FlagIcon className="h-3.5 w-3.5 text-slate-900 dark:text-slate-100" />
                ) : (
                  point.sequence
                )}
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                    {point.haltName}
                  </p>
                  <span className="text-xs font-semibold tabular-nums text-slate-500 dark:text-slate-400">
                    ETA +{point.etaMinutes} min
                  </span>
                </div>
                <p className="mt-0.5 flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                  <MapPinIcon className="h-3 w-3" />
                  {(point as any).district || 'Transit corridor'} · {point.distanceFromOriginKm} km from origin
                </p>
              </div>
            </li>
          );
        })}
      </ol>

      <div className="h-[320px] overflow-hidden rounded border border-slate-200 dark:border-slate-800 lg:h-full lg:min-h-[320px]">
        <MapContainer
          key={route.id || 'route-map'}
          center={safeCenter}
          zoom={route.distanceKm > 60 ? 9 : 11}
          scrollWheelZoom={false}
          attributionControl={false}
          style={{ height: '100%', width: '100%' }}>
          <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
          {points.length > 0 && (
            <Polyline
              positions={points.map((p) => [p.lat, p.lng] as [number, number])}
              pathOptions={{ color: '#2563EB', weight: 4, opacity: 0.8 }}
            />
          )}

          {points.map((p) => (
            <Marker key={p.haltId} position={[p.lat, p.lng]} icon={haltIcon(p.sequence)}>
              <Popup>
                <p className="text-sm font-semibold text-slate-900">{p.haltName}</p>
                <p className="text-xs text-slate-600">
                  Halt {p.sequence} · {p.distanceFromOriginKm} km · ETA +{p.etaMinutes} min
                </p>
                <p className="text-xs tabular-nums text-slate-500">
                  {p.lat?.toFixed(4)}, {p.lng?.toFixed(4)}
                </p>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>
    </div>
  );
}