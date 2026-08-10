export function formatCurrency(
  value: number,
  opts: { compact?: boolean; currency?: string; decimals?: number } = {}
): string {
  const { compact = false, currency = 'EGP', decimals = 0 } = opts;
  if (value === null || value === undefined || Number.isNaN(value)) return `${currency} 0`;

  const abs = Math.abs(value);
  let str: string;

  if (compact) {
    if (abs >= 1_000_000_000) str = `${(value / 1_000_000_000).toFixed(1)}B`;
    else if (abs >= 1_000_000) str = `${(value / 1_000_000).toFixed(1)}M`;
    else if (abs >= 1_000) str = `${(value / 1_000).toFixed(0)}K`;
    else str = value.toFixed(0);
    return `${currency} ${str}`;
  }

  str = value.toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
  return `${currency} ${str}`;
}

export function formatNumber(value: number, compact = false): string {
  return value.toLocaleString('en-US', { notation: compact ? 'compact' : 'standard' });
}

export function formatPercent(value: number, decimals = 1): string {
  const sign = value > 0 ? '+' : '';
  return `${sign}${value.toFixed(decimals)}%`;
}
