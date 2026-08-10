import type { ReactNode } from 'react';
import { Inbox } from 'lucide-react';

interface EmptyStateProps {
  title?: string;
  message?: string;
  icon?: ReactNode;
  action?: ReactNode;
  className?: string;
}

export function EmptyState({
  title = 'Nothing here yet',
  message = 'Data will appear here once available.',
  icon,
  action,
  className,
}: EmptyStateProps) {
  return (
    <div className={`flex flex-col items-center justify-center text-center py-12 px-6 ${className ?? ''}`}>
      <div className="w-12 h-12 rounded-xl bg-navy-100 flex items-center justify-center text-navy-400 mb-3">
        {icon ?? <Inbox className="w-6 h-6" />}
      </div>
      <h4 className="text-sm font-semibold text-navy-700">{title}</h4>
      <p className="text-sm text-navy-400 mt-1 max-w-xs">{message}</p>
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}
