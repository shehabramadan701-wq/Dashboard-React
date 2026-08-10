import { useNavigate } from 'react-router-dom';
import { CheckCircle2, Lock, ArrowRight, TrendingUp, TrendingDown, DollarSign, Receipt, AlertCircle } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Skeleton } from '@/components/ui/Skeleton';
import { ErrorState } from '@/components/ui/ErrorState';
import { formatCurrency } from '@/utils/formatCurrency';
import { formatDate } from '@/utils/formatDate';
import { useAuth } from '@/context/AuthContext';
import { cn } from '@/lib/utils';
import type { MonthlyClosing as ClosingType } from '@/types';

interface Props {
  data: ClosingType;
  loading?: boolean;
  error?: string | null;
  onRetry?: () => void;
}

export function MonthlyClosing({ data, loading, error, onRetry }: Props) {
  const navigate = useNavigate();
  const { user } = useAuth();
  const canClose = user?.role === 'GM' || user?.role === 'OWNER';
  const isClosed = data.status === 'CLOSED';
  const isOpen = data.status === 'OPEN';

  if (error) {
    return (
      <Card className="h-full">
        <ErrorState message={error} onRetry={onRetry} className="h-[280px]" />
      </Card>
    );
  }

  if (loading) {
    return (
      <Card className="h-full">
        <div className="flex items-center justify-between mb-4">
          <Skeleton className="h-5 w-40" />
          <Skeleton className="h-6 w-16 rounded-full" />
        </div>
        <div className="grid grid-cols-2 gap-3 mb-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-16 w-full rounded-lg" />
          ))}
        </div>
        <Skeleton className="h-10 w-full rounded-lg" />
      </Card>
    );
  }

  const metrics = [
    { label: 'Sales', value: data.sales, icon: <TrendingUp className="w-3.5 h-3.5" />, tone: 'text-brand-600 bg-brand-50' },
    { label: 'Collected', value: data.collected, icon: <DollarSign className="w-3.5 h-3.5" />, tone: 'text-success-600 bg-success-50' },
    { label: 'Commission', value: data.commission, icon: <Receipt className="w-3.5 h-3.5" />, tone: 'text-blue-600 bg-blue-50' },
    { label: 'Expenses', value: data.expenses, icon: <Receipt className="w-3.5 h-3.5" />, tone: 'text-warning-600 bg-warning-50' },
  ];

  return (
    <Card className="h-full flex flex-col">
      <div className="flex items-center justify-between mb-1">
        <div>
          <h3 className="text-[15px] font-semibold text-navy-900">{data.month} {data.year} Closing</h3>
          <p className="text-xs text-navy-500 mt-0.5">Monthly financial summary</p>
        </div>
        {isClosed ? (
          <Badge tone="success" dot>CLOSED</Badge>
        ) : (
          <Badge tone="warning" dot>OPEN</Badge>
        )}
      </div>

      <div className="grid grid-cols-2 gap-2.5 my-4">
        {metrics.map((m) => (
          <div key={m.label} className="rounded-lg bg-navy-50 px-3 py-2.5">
            <div className="flex items-center gap-1.5 text-xs text-navy-500 mb-1">
              <span className={cn('w-5 h-5 rounded flex items-center justify-center', m.tone)}>{m.icon}</span>
              {m.label}
            </div>
            <div className="text-sm font-bold text-navy-900">{formatCurrency(m.value, { compact: true })}</div>
          </div>
        ))}
      </div>

      <div className={cn(
        'rounded-lg px-3 py-2.5 flex items-center gap-2 mb-4',
        isOpen ? 'bg-warning-50' : 'bg-success-50'
      )}>
        {isOpen ? (
          <>
            <AlertCircle className="w-4 h-4 text-warning-600 flex-shrink-0" />
            <span className="text-xs text-warning-700">
              Outstanding: <strong>{formatCurrency(data.outstanding, { compact: true })}</strong> — closing is still open
            </span>
          </>
        ) : (
          <>
            <CheckCircle2 className="w-4 h-4 text-success-600 flex-shrink-0" />
            <div className="text-xs text-success-700">
              <div>Closing completed on {data.closedAt ? formatDate(data.closedAt, { format: 'long' }) : '—'}</div>
              {data.closedBy && <div className="text-success-600">Closed by: {data.closedBy}</div>}
            </div>
          </>
        )}
      </div>

      <div className="flex gap-2 mt-auto">
        <Button variant="outline" size="md" fullWidth icon={<ArrowRight className="w-4 h-4" />} onClick={() => navigate('/closing')}>
          View Closing
        </Button>
        {isOpen && canClose && (
          <Button variant="primary" size="md" fullWidth icon={<Lock className="w-4 h-4" />} onClick={() => navigate('/closing')}>
            Review &amp; Close
          </Button>
        )}
      </div>
    </Card>
  );
}
