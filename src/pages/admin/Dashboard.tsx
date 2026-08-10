import { useState, useEffect, useCallback } from 'react';
import {
  DollarSign, TrendingUp, FileText, Percent, Receipt, AlertCircle,
} from 'lucide-react';
import { PageHeader } from '@/components/layout/PageHeader';
import { StatCard } from '@/components/dashboard/StatCard';
import { SalesOverview } from '@/components/dashboard/SalesOverview';
import { AgentPerformance } from '@/components/dashboard/AgentPerformance';
import { ProjectPerformance } from '@/components/dashboard/ProjectPerformance';
import { RecentSales } from '@/components/dashboard/RecentSales';
import { RecentPayments } from '@/components/dashboard/RecentPayments';
import { ExpenseSummary } from '@/components/dashboard/ExpenseSummary';
import { MonthlyClosing } from '@/components/dashboard/MonthlyClosing';
import { QuickActions } from '@/components/dashboard/QuickActions';
import { Toast } from '@/components/ui/ErrorState';
import { useAuth } from '@/context/AuthContext';
import { dateRangeLabel } from '@/utils/formatDate';
import {
  getDashboardStats, getSalesOverview, getAgentPerformance, getProjectPerformance,
  getRecentSales, getRecentPayments, getExpenseSummary, getCurrentClosing,
} from '@/services/dashboardService';
import type {
  DashboardStats, SalesOverviewPoint, AgentPerformance as AgentType,
  ProjectPerformance as ProjectType, RecentSale, RecentPayment,
  ExpenseSummary as ExpenseType, MonthlyClosing as ClosingType,
} from '@/types';

export default function Dashboard() {
  const { user } = useAuth();
  const [now] = useState(() => new Date());
  const rangeStart = new Date(now.getFullYear(), now.getMonth(), 1);
  const rangeEnd = new Date(now.getFullYear(), now.getMonth() + 1, 0);
  const [toast, setToast] = useState<string | null>(null);

  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [overview, setOverview] = useState<SalesOverviewPoint[]>([]);
  const [agents, setAgents] = useState<AgentType[]>([]);
  const [projects, setProjects] = useState<ProjectType[]>([]);
  const [sales, setSales] = useState<RecentSale[]>([]);
  const [payments, setPayments] = useState<RecentPayment[]>([]);
  const [expenses, setExpenses] = useState<ExpenseType | null>(null);
  const [closing, setClosing] = useState<ClosingType | null>(null);

  const [loading, setLoading] = useState(true);
  const [errors, setErrors] = useState<Record<string, string | null>>({});

  const loadAll = useCallback(async () => {
    setLoading(true);
    setErrors({});
    const results = await Promise.allSettled([
      getDashboardStats(), getSalesOverview(), getAgentPerformance(),
      getProjectPerformance('month'), getRecentSales(), getRecentPayments(),
      getExpenseSummary(), getCurrentClosing(),
    ]);
    const keys = ['stats', 'overview', 'agents', 'projects', 'sales', 'payments', 'expenses', 'closing'];
    const newErrors: Record<string, string | null> = {};
    results.forEach((r, i) => {
      if (r.status === 'rejected') newErrors[keys[i]] = r.reason?.message ?? 'Failed to load';
    });
    setErrors(newErrors);

    if (results[0].status === 'fulfilled') setStats(results[0].value);
    if (results[1].status === 'fulfilled') setOverview(results[1].value);
    if (results[2].status === 'fulfilled') setAgents(results[2].value);
    if (results[3].status === 'fulfilled') setProjects(results[3].value);
    if (results[4].status === 'fulfilled') setSales(results[4].value);
    if (results[5].status === 'fulfilled') setPayments(results[5].value);
    if (results[6].status === 'fulfilled') setExpenses(results[6].value);
    if (results[7].status === 'fulfilled') setClosing(results[7].value);
    setLoading(false);
  }, []);

  useEffect(() => { loadAll(); }, [loadAll]);

  function handleExport() {
    setToast('Report exported successfully');
    setTimeout(() => setToast(null), 3000);
  }

  function handleDeleteSale(sale: RecentSale) {
    setSales((prev) => prev.filter((s) => s.id !== sale.id));
    setToast(`Sale ${sale.id} deleted`);
    setTimeout(() => setToast(null), 3000);
  }

  if (!user) return null;
  const isOperation = user.role === 'OPERATION';

  const kpiCards = [
    { icon: <DollarSign className="w-5 h-5 text-brand-600" />, label: 'Total Sales', value: stats?.totalSales ?? 0, change: stats?.changes?.totalSales ?? 0, iconBg: 'bg-brand-50' },
    { icon: <TrendingUp className="w-5 h-5 text-success-600" />, label: 'Total Collected', value: stats?.totalCollected ?? 0, change: stats?.changes?.totalCollected ?? 0, iconBg: 'bg-success-50' },
    { icon: <AlertCircle className="w-5 h-5 text-warning-600" />, label: 'Outstanding', value: stats?.outstanding ?? 0, change: stats?.changes?.outstanding ?? 0, iconBg: 'bg-warning-50' },
    { icon: <FileText className="w-5 h-5 text-blue-600" />, label: 'Total Deals', value: stats?.totalDeals ?? 0, change: stats?.changes?.totalDeals ?? 0, format: 'number' as const, iconBg: 'bg-blue-50' },
    { icon: <Percent className="w-5 h-5 text-brand-600" />, label: 'Total Commission', value: stats?.totalCommission ?? 0, change: stats?.changes?.totalCommission ?? 0, iconBg: 'bg-brand-50' },
    { icon: <Receipt className="w-5 h-5 text-warning-600" />, label: 'Total Expenses', value: stats?.totalExpenses ?? 0, change: stats?.changes?.totalExpenses ?? 0, iconBg: 'bg-warning-50' },
  ];

  return (
    <div className="animate-fadeIn">
      <PageHeader
        title="Dashboard"
        subtitle={`Welcome back, ${user.name} 👋`}
        dateRange={dateRangeLabel(rangeStart, rangeEnd)}
        onExport={handleExport}
      />

      {/* Quick actions — prominent for Operation */}
      {isOperation && (
        <div className="mb-6 animate-slideUp">
          <QuickActions />
        </div>
      )}

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-6 gap-4 mb-6">
        {kpiCards.map((c) => (
          <StatCard key={c.label} {...c} loading={loading} />
        ))}
      </div>

      {/* Row 3: Chart + Closing */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
        <div className="lg:col-span-2">
          <SalesOverview
            data={overview}
            loading={loading && !overview.length}
            error={errors.overview}
            onRetry={loadAll}
          />
        </div>
        <div>
          {closing && (
            <MonthlyClosing
              data={closing}
              loading={loading && !closing}
              error={errors.closing}
              onRetry={loadAll}
            />
          )}
        </div>
      </div>

      {/* Row 4: Agents + Projects */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-6">
        <AgentPerformance
          data={agents}
          loading={loading && !agents.length}
          error={errors.agents}
          onRetry={loadAll}
        />
        <ProjectPerformance
          data={projects}
          loading={loading && !projects.length}
          error={errors.projects}
          onRetry={loadAll}
        />
      </div>

      {/* Row 5: Recent Sales + Payments */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-6">
        <RecentSales
          data={sales}
          loading={loading && !sales.length}
          error={errors.sales}
          onRetry={loadAll}
          onDelete={handleDeleteSale}
          compact
        />
        <RecentPayments
          data={payments}
          loading={loading && !payments.length}
          error={errors.payments}
          onRetry={loadAll}
        />
      </div>

      {/* Row 6: Expenses + Quick Actions (non-Operation) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {expenses && (
          <ExpenseSummary
            data={expenses}
            loading={loading && !expenses}
            error={errors.expenses}
            onRetry={loadAll}
          />
        )}
        {!isOperation && <QuickActions />}
      </div>

      {toast && <Toast message={toast} onClose={() => setToast(null)} />}
    </div>
  );
}
