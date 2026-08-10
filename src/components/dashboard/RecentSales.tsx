import { Eye, Pencil, Trash2, ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Card, CardHeader } from '@/components/ui/Card';
import { Table, type Column } from '@/components/ui/Table';
import { Badge, statusToTone } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { SkeletonTable } from '@/components/ui/Skeleton';
import { EmptyState } from '@/components/ui/EmptyState';
import { ErrorState } from '@/components/ui/ErrorState';
import { ConfirmDialog } from '@/components/ui/Modal';
import { formatCurrency } from '@/utils/formatCurrency';
import { formatDate } from '@/utils/formatDate';
import { useState } from 'react';
import type { RecentSale } from '@/types';

interface Props {
  data: RecentSale[];
  loading?: boolean;
  error?: string | null;
  onRetry?: () => void;
  onDelete?: (sale: RecentSale) => void;
  compact?: boolean;
}

export function RecentSales({ data, loading, error, onRetry, onDelete, compact = false }: Props) {
  const navigate = useNavigate();
  const [confirmSale, setConfirmSale] = useState<RecentSale | null>(null);

  const columns: Column<RecentSale>[] = [
    { key: 'id', header: 'Sale ID', render: (s: RecentSale) => <span className="font-mono text-xs text-navy-700">{s.id}</span> },
    { key: 'agent', header: 'Agent', render: (s: RecentSale) => <span className="font-medium text-navy-800">{s.agent}</span> },
    { key: 'project', header: 'Project', render: (s: RecentSale) => <span className="text-navy-600">{s.project}</span> },
    { key: 'unit', header: 'Unit', render: (s: RecentSale) => <span className="text-navy-600">{s.unit}</span> },
    ...(compact ? [] : [{ key: 'customer', header: 'Customer', render: (s: RecentSale) => <span className="text-navy-600">{s.customer}</span> }]),
    { key: 'saleValue', header: 'Sale Value', render: (s: RecentSale) => <span className="font-semibold text-navy-800">{formatCurrency(s.saleValue, { compact: true })}</span> },
    { key: 'commission', header: 'Commission', render: (s: RecentSale) => <span className="text-navy-600">{formatCurrency(s.commission, { compact: true })}</span> },
    { key: 'date', header: 'Date', render: (s: RecentSale) => <span className="text-navy-500 text-xs">{formatDate(s.date)}</span> },
    {
      key: 'status', header: 'Status',
      render: (s: RecentSale) => <Badge tone={statusToTone(s.status)} dot>{s.status}</Badge>,
    },
    {
      key: 'actions', header: 'Actions', headerClassName: 'text-right', className: 'text-right',
      render: (s: RecentSale) => (
        <div className="flex items-center justify-end gap-1">
          <button onClick={() => navigate(`/sales/${s.id}`)} className="p-1.5 rounded-md text-navy-400 hover:text-navy-700 hover:bg-navy-100" title="View">
            <Eye className="w-4 h-4" />
          </button>
          <button onClick={() => navigate(`/sales/${s.id}/edit`)} className="p-1.5 rounded-md text-navy-400 hover:text-brand-600 hover:bg-brand-50" title="Edit">
            <Pencil className="w-4 h-4" />
          </button>
          <button
            onClick={() => setConfirmSale(s)}
            className="p-1.5 rounded-md text-navy-400 hover:text-danger-600 hover:bg-danger-50"
            title="Delete"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      ),
    },
  ];

  return (
    <Card className="h-full flex flex-col">
      <CardHeader
        title="Recent Sales"
        subtitle={`${Array.isArray(data) ? data.length : 0} transactions`}
        action={
          <Button variant="ghost" size="sm" iconRight={<ChevronRight className="w-4 h-4" />} onClick={() => navigate('/sales')}>
            View All
          </Button>
        }
      />
      {error ? (
        <ErrorState message={error} onRetry={onRetry} className="flex-1" />
      ) : loading ? (
        <SkeletonTable rows={5} cols={7} />
      ) : (Array.isArray(data) ? data : []).length === 0 ? (
        <EmptyState title="No sales yet" message="New sales will appear here once recorded." />
      ) : (
        <Table columns={columns} data={Array.isArray(data) ? data : []} rowKey={(s) => s.id} compact />
      )}
      <ConfirmDialog
        open={!!confirmSale}
        onClose={() => setConfirmSale(null)}
        onConfirm={() => { if (confirmSale && onDelete) onDelete(confirmSale); }}
        title="Delete sale?"
        message={`Are you sure you want to delete ${confirmSale?.id}? This action cannot be undone.`}
        confirmLabel="Delete"
        danger
      />
    </Card>
  );
}
