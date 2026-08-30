export function lkr(amount?: number | null, compact = false): string {
  const val = typeof amount === 'number' && !isNaN(amount) ? amount : 0;
  if (compact && Math.abs(val) >= 1_000_000) {
    return `LKR ${(val / 1_000_000).toFixed(2)}M`;
  }
  if (compact && Math.abs(val) >= 1_000) {
    return `LKR ${(val / 1_000).toFixed(1)}K`;
  }
  return `LKR ${val.toLocaleString('en-LK', { maximumFractionDigits: 2 })}`;
}

export function num(value?: number | null): string {
  const val = typeof value === 'number' && !isNaN(value) ? value : 0;
  return val.toLocaleString('en-LK');
}

export function pct(value?: number | null, digits = 1): string {
  const val = typeof value === 'number' && !isNaN(value) ? value : 0;
  return `${val.toFixed(digits)}%`;
}

export function daysUntil(dateIso?: string | null, today = '2026-08-25'): number {
  if (!dateIso) return 0;
  const d = new Date(dateIso).getTime();
  if (isNaN(d)) return 0;
  const ms = d - new Date(today).getTime();
  return Math.round(ms / 86_400_000);
}

export function shortDate(dateIso?: string | null): string {
  if (!dateIso) return '—';
  const d = new Date(dateIso);
  if (isNaN(d.getTime())) return String(dateIso);
  return d.toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric'
  });
}

export function dateTime(iso?: string | null): string {
  if (!iso) return '—';
  const d = new Date(iso);
  if (isNaN(d.getTime())) return String(iso);
  return d.toLocaleString('en-GB', {
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false
  });
}

export function timeOnly(iso?: string | null): string {
  if (!iso) return '—';
  const d = new Date(iso);
  if (isNaN(d.getTime())) return String(iso);
  return d.toLocaleTimeString('en-GB', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false
  });
}