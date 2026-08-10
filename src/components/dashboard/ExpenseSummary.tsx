import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { Card, CardHeader } from '@/components/ui/Card';
import { Skeleton } from '@/components/ui/Skeleton';
import { ErrorState } from '@/components/ui/ErrorState';
import { formatCurrency } from '@/utils/formatCurrency';
import type { ExpenseSummary as ExpenseSummaryType } from '@/types';

interface Props {
  data: ExpenseSummaryType;
  loading?: boolean;
  error?: string | null;
  onRetry?: () => void;
}

function TooltipBox({ active, payload }: {
  active?: boolean; payload?: { name: string; value: number; payload: { color: string } }[];
}) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-navy-900 text-white px-3 py-2 rounded-lg shadow-elevated text-xs">
      <div className="font-semibold">{payload[0].name}</div>
      <div className="text-navy-300 mt-0.5">{formatCurrency(payload[0].value)}</div>
    </div>
  );
}

export function ExpenseSummary({ data, loading, error, onRetry }: Props) {
  const safeData: ExpenseSummaryType = data && Array.isArray(data.items) ? data : { items: [], total: 0 };
  return (
    <Card className="h-full">
      <CardHeader title="Expense Overview" subtitle={formatCurrency(safeData.total, { compact: true })} />
      {error ? (
        <ErrorState message={error} onRetry={onRetry} className="h-[180px]" />
      ) : loading ? (
        <div className="flex items-center gap-4">
          <Skeleton className="w-[130px] h-[130px] rounded-full flex-shrink-0" />
          <div className="flex-1 space-y-2">
            {Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} className="h-4 w-full" />
            ))}
          </div>
        </div>
      ) : (
        <div className="flex flex-col sm:flex-row items-center gap-4">
          <div className="relative w-[130px] h-[130px] flex-shrink-0">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={safeData.items} dataKey="amount" nameKey="category" cx="50%" cy="50%" innerRadius={38} outerRadius={58} paddingAngle={2} stroke="none">
                  {safeData.items.map((e, i) => (
                    <Cell key={i} fill={e.color} />
                  ))}
                </Pie>
                <Tooltip content={<TooltipBox />} />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-[9px] text-navy-400 uppercase tracking-wide font-medium">Total</span>
              <span className="text-sm font-bold text-navy-900">{formatCurrency(safeData.total, { compact: true })}</span>
            </div>
          </div>
          <div className="flex-1 space-y-2 w-full">
            {safeData.items.map((e) => (
              <div key={e.category} className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: e.color }} />
                <span className="text-sm text-navy-600 flex-1">{e.category}</span>
                <span className="text-sm font-medium text-navy-800">{formatCurrency(e.amount, { compact: true })}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </Card>
  );
}
