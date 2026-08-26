export function lkr(amount: number, compact = false): string {
  if (compact && Math.abs(amount) >= 1_000_000) {
    return `LKR ${(amount / 1_000_000).toFixed(2)}M`;
  }
  if (compact && Math.abs(amount) >= 1_000) {
    return `LKR ${(amount / 1_000).toFixed(1)}K`;
  }
  return `LKR ${amount.toLocaleString('en-LK', { maximumFractionDigits: 2 })}`;
}

export function num(value: number): string {
  return value.toLocaleString('en-LK');
}

export function pct(value: number, digits = 1): string {
  return `${value.toFixed(digits)}%`;
}

export function daysUntil(dateIso: string, today = '2026-08-25'): number {
  const ms = new Date(dateIso).getTime() - new Date(today).getTime();
  return Math.round(ms / 86_400_000);
}

export function shortDate(dateIso: string): string {
  return new Date(dateIso).toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric'
  });
}

export function dateTime(iso: string): string {
  return new Date(iso).toLocaleString('en-GB', {
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false
  });
}

export function timeOnly(iso: string | null): string {
  if (!iso) return '—';
  return new Date(iso).toLocaleTimeString('en-GB', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false
  });
}