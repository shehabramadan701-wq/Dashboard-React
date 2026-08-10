import type { ReactNode } from 'react';
import { Calendar, Download } from 'lucide-react';
import { Button } from '@/components/ui/Button';

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  dateRange?: string;
  onExport?: () => void;
  actions?: ReactNode;
}

export function PageHeader({ title, subtitle, dateRange, onExport, actions }: PageHeaderProps) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6 animate-slideUp">
      <div>
        <h1 className="text-2xl font-bold text-navy-900 tracking-tight">{title}</h1>
        {subtitle && <p className="text-sm text-navy-500 mt-1">{subtitle}</p>}
      </div>
      <div className="flex items-center gap-3 flex-wrap">
        {actions}
        {dateRange && (
          <div className="flex items-center gap-2 h-10 px-3.5 bg-white border border-navy-200 rounded-lg text-sm text-navy-600 shadow-sm">
            <Calendar className="w-4 h-4 text-navy-400" />
            <span className="font-medium">{dateRange}</span>
          </div>
        )}
        {onExport && (
          <Button variant="outline" size="md" icon={<Download className="w-4 h-4" />} onClick={onExport}>
            Export Report
          </Button>
        )}
      </div>
    </div>
  );
}
