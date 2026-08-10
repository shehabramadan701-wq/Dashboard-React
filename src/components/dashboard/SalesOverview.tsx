import { useState } from 'react';
import {
  ComposedChart, Line, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from 'recharts';
import { Card, CardHeader } from '@/components/ui/Card';
import { SkeletonChart } from '@/components/ui/Skeleton';
import { ErrorState } from '@/components/ui/ErrorState';
import { formatCurrency } from '@/utils/formatCurrency';
import type { SalesOverviewPoint } from '@/types';
import { cn } from '@/lib/utils';

interface Props {
  data: SalesOverviewPoint[];
  loading?: boolean;
  error?: string | null;
  onRetry?: () => void;
}

const ranges = [
  { label: '6M', months: 6 },
  { label: '1Y', months: 12 },
  { label: 'ALL', months: 24 },
];

function formatY(value: number) {
  if (value >= 1_000_000) return `${(value / 1_000_000).toFixed(0)}M`;
  if (value >= 1_000) return `${(value / 1_000).toFixed(0)}K`;
  return value.toString();
}

function CustomTooltip({ active, payload, label }: {
  active?: boolean; payload?: { name: string; value: number; color: string }[]; label?: string;
}) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-navy-900 text-white px-3 py-2.5 rounded-lg shadow-elevated text-xs min-w-[140px]">
      <div className="font-semibold mb-1.5">{label}</div>
      {payload.map((p) => (
        <div key={p.name} className="flex items-center justify-between gap-3">
          <span className="flex items-center gap-1.5 text-navy-300 capitalize">
            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: p.color }} />
            {p.name}
          </span>
          <span className="font-semibold">{formatCurrency(p.value, { compact: true })}</span>
        </div>
      ))}
    </div>
  );
}

export function SalesOverview({ data, loading, error, onRetry }: Props) {
  const [range, setRange] = useState(0);
  const safeData = Array.isArray(data) ? data : [];
  const sliced = safeData.slice(-ranges[range].months);

  return (
    <Card className="h-full">
      <CardHeader
        title="Sales & Collections Overview"
        subtitle="Monthly sales value vs collected amounts"
        action={
          <div className="flex bg-navy-100 rounded-lg p-0.5">
            {ranges.map((r, i) => (
              <button
                key={r.label}
                onClick={() => setRange(i)}
                className={cn(
                  'px-2.5 py-1 text-xs font-medium rounded-md transition-colors',
                  range === i ? 'bg-white text-navy-800 shadow-sm' : 'text-navy-500 hover:text-navy-700'
                )}
              >
                {r.label}
              </button>
            ))}
          </div>
        }
      />
      {error ? (
        <ErrorState message={error} onRetry={onRetry} className="h-[280px]" />
      ) : loading ? (
        <SkeletonChart />
      ) : (
        <ResponsiveContainer width="100%" height={280}>
          <ComposedChart data={sliced} margin={{ top: 10, right: 8, left: -10, bottom: 0 }}>
            <defs>
              <linearGradient id="colorCollections" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#a78bfa" stopOpacity={0.25} />
                <stop offset="95%" stopColor="#a78bfa" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
            <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#64748b' }} axisLine={false} tickLine={false} />
            <YAxis tickFormatter={formatY} tick={{ fontSize: 12, fill: '#64748b' }} axisLine={false} tickLine={false} width={50} />
            <Tooltip content={<CustomTooltip />} cursor={{ stroke: '#e2e8f0', strokeWidth: 1 }} />
            <Legend
              iconType="circle"
              iconSize={8}
              wrapperStyle={{ fontSize: 12, paddingTop: 8 }}
            />
            <Area
              type="monotone"
              dataKey="collections"
              name="Collections"
              stroke="#a78bfa"
              strokeWidth={2}
              fill="url(#colorCollections)"
            />
            <Line
              type="monotone"
              dataKey="sales"
              name="Sales"
              stroke="#7c3aed"
              strokeWidth={2.5}
              dot={{ r: 3, fill: '#7c3aed', strokeWidth: 0 }}
              activeDot={{ r: 5, fill: '#7c3aed', stroke: '#fff', strokeWidth: 2 }}
            />
          </ComposedChart>
        </ResponsiveContainer>
      )}
    </Card>
  );
}
