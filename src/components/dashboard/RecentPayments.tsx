import { Building2, Banknote, Landmark, Wallet, ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Card, CardHeader } from '@/components/ui/Card';
import { Badge, statusToTone } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Skeleton } from '@/components/ui/Skeleton';
import { EmptyState } from '@/components/ui/EmptyState';
import { ErrorState } from '@/components/ui/ErrorState';
import { formatCurrency } from '@/utils/formatCurrency';
import { formatDate } from '@/utils/formatDate';
import type { RecentPayment, PaymentMethod } from '@/types';

interface Props {
  data: RecentPayment[];
  loading?: boolean;
  error?: string | null;
  onRetry?: () => void;
}

const methodIcons: Record<PaymentMethod, React.ReactNode> = {
  'Bank Transfer': <Landmark className="w-4 h-4" />,
  Cash: <Banknote className="w-4 h-4" />,
  Cheque: <Building2 className="w-4 h-4" />,
  Other: <Wallet className="w-4 h-4" />,
};

const methodBg: Record<PaymentMethod, string> = {
  'Bank Transfer': 'bg-blue-50 text-blue-600',
  Cash: 'bg-success-50 text-success-600',
  Cheque: 'bg-brand-50 text-brand-600',
  Other: 'bg-navy-100 text-navy-500',
};

export function RecentPayments({ data, loading, error, onRetry }: Props) {
  const navigate = useNavigate();

  return (
    <Card className="h-full flex flex-col">
      <CardHeader
        title="Latest Collections"
        subtitle="Recent payment transactions"
        action={
          <Button variant="ghost" size="sm" iconRight={<ChevronRight className="w-4 h-4" />} onClick={() => navigate('/payments')}>
            View All
          </Button>
        }
      />
      {error ? (
        <ErrorState message={error} onRetry={onRetry} className="flex-1" />
      ) : loading ? (
        <div className="space-y-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="flex items-center gap-3">
              <Skeleton className="w-9 h-9 rounded-lg flex-shrink-0" />
              <div className="flex-1 space-y-1.5">
                <Skeleton className="h-3.5 w-32" />
                <Skeleton className="h-3 w-24" />
              </div>
              <Skeleton className="h-4 w-20" />
            </div>
          ))}
        </div>
      ) : (Array.isArray(data) ? data : []).length === 0 ? (
        <EmptyState title="No payments yet" message="Collections will appear here once recorded." />
      ) : (
        <div className="space-y-1 -mx-2">
          {(Array.isArray(data) ? data : []).map((p) => (
            <div
              key={p.id}
              className="flex items-center gap-3 px-2 py-2.5 rounded-lg hover:bg-navy-50 transition-colors group"
            >
              <div className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 ${methodBg[p.method]}`}>
                {methodIcons[p.method]}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs text-navy-500">{p.id}</span>
                  <Badge tone={statusToTone(p.status)} className="!px-2 !py-0">{p.status}</Badge>
                </div>
                <div className="text-sm text-navy-700 truncate mt-0.5">
                  {p.customer} · <span className="text-navy-400">{p.project}</span>
                </div>
              </div>
              <div className="text-right flex-shrink-0">
                <div className="text-sm font-semibold text-navy-900">{formatCurrency(p.amount, { compact: true })}</div>
                <div className="text-[11px] text-navy-400">{formatDate(p.date, { format: 'relative' })}</div>
              </div>
            </div>
          ))}
        </div>
      )}
    </Card>
  );
}
