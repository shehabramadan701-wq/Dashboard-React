import { TrendingUp, TrendingDown } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Skeleton } from '@/components/ui/Skeleton';
import { formatCurrency, formatPercent, formatNumber } from '@/utils/formatCurrency';
import { cn } from '@/lib/utils';

interface StatCardProps {
  icon: React.ReactNode;
  label: string;
  value: number;
  change: number;
  format?: 'currency' | 'number';
  subtitle?: string;
  iconBg: string;
  loading?: boolean;
}

export function StatCard({
  icon, label, value, change, format = 'currency', subtitle, iconBg, loading,
}: StatCardProps) {
  if (loading) {
    return (
      <Card>
        <div className="flex items-center justify-between mb-4">
          <Skeleton className="h-4 w-20" />
          <Skeleton className="h-10 w-10 rounded-lg" />
        </div>
        <Skeleton className="h-8 w-28 mb-2" />
        <Skeleton className="h-3 w-24" />
      </Card>
    );
  }

  const positive = change >= 0;
  const isNegativeMetric = label === 'Outstanding';
  const goodChange = isNegativeMetric ? !positive : positive;
  const displayValue = format === 'currency' ? formatCurrency(value, { compact: true }) : formatNumber(value, true);

  return (
    <Card className="hover:shadow-elevated transition-shadow duration-200 group">
      <div className="flex items-start justify-between mb-4">
        <span className="text-[13px] font-medium text-navy-500">{label}</span>
        <div className={cn('w-10 h-10 rounded-lg flex items-center justify-center', iconBg)}>
          {icon}
        </div>
      </div>
      <div className="text-2xl font-bold text-navy-900 tracking-tight">{displayValue}</div>
      <div className="flex items-center gap-1.5 mt-2">
        <span
          className={cn(
            'inline-flex items-center gap-0.5 text-xs font-semibold',
            goodChange ? 'text-success-600' : 'text-danger-600'
          )}
        >
          {positive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
          {formatPercent(change)}
        </span>
        <span className="text-xs text-navy-400">{subtitle ?? 'vs last month'}</span>
      </div>
    </Card>
  );
}
