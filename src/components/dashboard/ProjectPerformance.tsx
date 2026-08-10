import { useState } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { Card, CardHeader } from '@/components/ui/Card';
import { Skeleton } from '@/components/ui/Skeleton';
import { ErrorState } from '@/components/ui/ErrorState';
import { formatCurrency } from '@/utils/formatCurrency';
import { cn } from '@/lib/utils';
import type { ProjectPerformance as ProjectType } from '@/types';

interface Props {
  data: ProjectType[];
  loading?: boolean;
  error?: string | null;
  onRetry?: () => void;
}

const periods: { label: string; value: 'month' | 'quarter' | 'year' }[] = [
  { label: 'Month', value: 'month' },
  { label: 'Quarter', value: 'quarter' },
  { label: 'Year', value: 'year' },
];

function DonutTooltip({ active, payload }: {
  active?: boolean; payload?: { name: string; value: number; payload: { color: string } }[];
}) {
  if (!active || !payload?.length) return null;
  const p = payload[0];
  return (
    <div className="bg-navy-900 text-white px-3 py-2 rounded-lg shadow-elevated text-xs">
      <div className="font-semibold">{p.name}</div>
      <div className="text-navy-300 mt-0.5">{formatCurrency(p.value, { compact: true })}</div>
    </div>
  );
}

export function ProjectPerformance({ data, loading, error, onRetry }: Props) {
  const [period, setPeriod] = useState<'month' | 'quarter' | 'year'>('month');
  const safeData = Array.isArray(data) ? data : [];
  const total = safeData.reduce((s, d) => s + d.value, 0);

  return (
    <Card className="h-full">
      <CardHeader
        title="Sales by Project"
        subtitle={formatCurrency(total, { compact: true })}
        action={
          <div className="flex bg-navy-100 rounded-lg p-0.5">
            {periods.map((p) => (
              <button
                key={p.value}
                onClick={() => setPeriod(p.value)}
                className={cn(
                  'px-2.5 py-1 text-xs font-medium rounded-md transition-colors',
                  period === p.value ? 'bg-white text-navy-800 shadow-sm' : 'text-navy-500 hover:text-navy-700'
                )}
              >
                {p.label}
              </button>
            ))}
          </div>
        }
      />
      {error ? (
        <ErrorState message={error} onRetry={onRetry} className="h-[220px]" />
      ) : loading ? (
        <div className="flex items-center justify-center h-[220px]">
          <Skeleton className="w-40 h-40 rounded-full" />
        </div>
      ) : (
        <div className="flex flex-col sm:flex-row items-center gap-4">
          <div className="relative w-[180px] h-[180px] flex-shrink-0">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={safeData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={80}
                  paddingAngle={2}
                  stroke="none"
                >
                  {safeData.map((entry, i) => (
                    <Cell key={i} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip content={<DonutTooltip />} />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-[10px] text-navy-400 font-medium uppercase tracking-wide">Total</span>
              <span className="text-base font-bold text-navy-900">{formatCurrency(total, { compact: true })}</span>
            </div>
          </div>
          <div className="flex-1 space-y-2 w-full">
            {safeData.map((p) => {
              const pct = total > 0 ? (p.value / total) * 100 : 0;
              return (
                <div key={p.name} className="flex items-center gap-2.5">
                  <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: p.color }} />
                  <span className="text-sm text-navy-600 flex-1 truncate">{p.name}</span>
                  <span className="text-sm font-semibold text-navy-800">{formatCurrency(p.value, { compact: true })}</span>
                  <span className="text-xs text-navy-400 w-10 text-right">{pct.toFixed(0)}%</span>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </Card>
  );
}
