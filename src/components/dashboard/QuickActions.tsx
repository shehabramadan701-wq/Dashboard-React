import { useNavigate } from 'react-router-dom';
import { PlusCircle, CreditCard, Receipt, CheckSquare, FileBarChart } from 'lucide-react';
import { Card, CardHeader } from '@/components/ui/Card';
import { cn } from '@/lib/utils';

interface Action {
  label: string;
  to: string;
  icon: React.ReactNode;
  variant: 'primary' | 'secondary' | 'outline';
}

const actions: Action[] = [
  { label: 'Add Sale', to: '/sales/new', icon: <PlusCircle className="w-5 h-5" />, variant: 'primary' },
  { label: 'Add Payment', to: '/payments/new', icon: <CreditCard className="w-5 h-5" />, variant: 'secondary' },
  { label: 'Add Expense', to: '/expenses/new', icon: <Receipt className="w-5 h-5" />, variant: 'outline' },
  { label: 'View Closing', to: '/closing', icon: <CheckSquare className="w-5 h-5" />, variant: 'outline' },
  { label: 'View Reports', to: '/reports', icon: <FileBarChart className="w-5 h-5" />, variant: 'outline' },
];

const variantStyles: Record<Action['variant'], string> = {
  primary: 'bg-brand-600 text-white hover:bg-brand-700 border-brand-600',
  secondary: 'bg-navy-900 text-white hover:bg-navy-800 border-navy-900',
  outline: 'bg-white text-navy-700 hover:bg-navy-50 border-navy-200',
};

export function QuickActions() {
  const navigate = useNavigate();

  return (
    <Card className="h-full">
      <CardHeader title="Quick Actions" subtitle="Jump to a task" />
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
        {actions.map((a) => (
          <button
            key={a.label}
            onClick={() => navigate(a.to)}
            className={cn(
              'flex flex-col items-start gap-2 p-3.5 rounded-xl border transition-all hover:shadow-soft active:scale-[0.98] text-left',
              variantStyles[a.variant]
            )}
          >
            {a.icon}
            <span className="text-sm font-medium leading-tight">{a.label}</span>
          </button>
        ))}
      </div>
    </Card>
  );
}
