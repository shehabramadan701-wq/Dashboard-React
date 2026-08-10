import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, ArrowUpDown, ArrowRight } from 'lucide-react';
import { Card, CardHeader } from '@/components/ui/Card';
import { Table, type Column } from '@/components/ui/Table';
import { Badge, statusToTone } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { SkeletonTable } from '@/components/ui/Skeleton';
import { EmptyState } from '@/components/ui/EmptyState';
import { ErrorState } from '@/components/ui/ErrorState';
import { formatCurrency } from '@/utils/formatCurrency';
import { cn } from '@/lib/utils';
import type { AgentPerformance as AgentType } from '@/types';

interface Props {
  data: AgentType[];
  loading?: boolean;
  error?: string | null;
  onRetry?: () => void;
}

type SortKey = 'name' | 'deals' | 'salesValue' | 'collected' | 'commission' | 'performance';

export function AgentPerformance({ data, loading, error, onRetry }: Props) {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [sortKey, setSortKey] = useState<SortKey>('salesValue');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc');

  const safeData = Array.isArray(data) ? data : [];
  const filtered = useMemo(() => {
    let result = safeData.filter((a) => a.name.toLowerCase().includes(search.toLowerCase()));
    result = [...result].sort((a, b) => {
      const av = a[sortKey];
      const bv = b[sortKey];
      if (typeof av === 'number' && typeof bv === 'number') return sortDir === 'asc' ? av - bv : bv - av;
      return sortDir === 'asc'
        ? String(av).localeCompare(String(bv))
        : String(bv).localeCompare(String(av));
    });
    return result;
  }, [safeData, search, sortKey, sortDir]);

  function toggleSort(key: SortKey) {
    if (sortKey === key) setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    else { setSortKey(key); setSortDir('desc'); }
  }

  const columns: Column<AgentType>[] = [
    {
      key: 'name', header: 'Agent', sortable: true,
      render: (a) => (
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-brand-100 flex items-center justify-center text-brand-700 text-xs font-semibold flex-shrink-0">
            {a.name.split(' ').map((n) => n[0]).join('').slice(0, 2)}
          </div>
          <span className="font-medium text-navy-800">{a.name}</span>
        </div>
      ),
    },
    { key: 'deals', header: 'Deals', sortable: true, render: (a) => <span className="font-medium text-navy-700">{a.deals}</span> },
    { key: 'salesValue', header: 'Sales Value', sortable: true, render: (a) => <span className="font-semibold text-navy-800">{formatCurrency(a.salesValue, { compact: true })}</span> },
    { key: 'collected', header: 'Collected', sortable: true, render: (a) => <span className="text-navy-600">{formatCurrency(a.collected, { compact: true })}</span> },
    { key: 'outstanding', header: 'Outstanding', render: (a) => <span className="text-warning-600">{formatCurrency(a.outstanding, { compact: true })}</span> },
    { key: 'commission', header: 'Commission', sortable: true, render: (a) => <span className="text-navy-700">{formatCurrency(a.commission, { compact: true })}</span> },
    {
      key: 'performance', header: 'Performance', sortable: true,
      render: (a) => {
        const pct = Math.min(100, Math.round((a.salesValue / a.target) * 100));
        return (
          <div className="flex items-center gap-2 min-w-[100px]">
            <div className="flex-1 h-1.5 bg-navy-100 rounded-full overflow-hidden">
              <div
                className={cn(
                  'h-full rounded-full transition-all',
                  pct >= 100 ? 'bg-success-500' : pct >= 70 ? 'bg-brand-500' : 'bg-warning-500'
                )}
                style={{ width: `${pct}%` }}
              />
            </div>
            <Badge tone={statusToTone(a.performance)} className="whitespace-nowrap">{a.performance}</Badge>
          </div>
        );
      },
    },
  ];

  return (
    <Card className="h-full flex flex-col">
      <CardHeader
        title="Agent Performance"
        subtitle={`${safeData.length} active agents`}
        action={
          <div className="flex items-center gap-2">
            <div className="relative">
              <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-navy-400" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search agents…"
                className="h-8 w-36 pl-8 pr-3 text-xs bg-navy-50 border border-navy-200 rounded-lg text-navy-700 placeholder:text-navy-400 focus:outline-none focus:ring-2 focus:ring-brand-500/30 focus:bg-white"
              />
            </div>
            <Button variant="outline" size="sm" iconRight={<ArrowRight className="w-3.5 h-3.5" />} onClick={() => navigate('/agents')}>
              View All
            </Button>
          </div>
        }
      />
      {error ? (
        <ErrorState message={error} onRetry={onRetry} className="flex-1" />
      ) : loading ? (
        <SkeletonTable rows={4} cols={7} />
      ) : filtered.length === 0 ? (
        <EmptyState title="No agents found" message="Try adjusting your search." />
      ) : (
        <Table
          columns={columns}
          data={filtered}
          rowKey={(a) => a.id}
          compact
          emptyState={<EmptyState title="No agents found" message="Try adjusting your search." />}
        />
      )}
      <div className="flex items-center gap-2 mt-3 pt-3 border-t border-navy-100 text-xs text-navy-400">
        <ArrowUpDown className="w-3 h-3" />
        <span>Click column headers to sort</span>
      </div>
    </Card>
  );
}
