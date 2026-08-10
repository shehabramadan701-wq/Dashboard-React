import type { ReactNode } from 'react';
import { AlertCircle, RefreshCw } from 'lucide-react';
import { Button } from './Button';

interface ErrorStateProps {
  message?: string;
  onRetry?: () => void;
  className?: string;
}

export function ErrorState({
  message = 'Something went wrong while loading this data.',
  onRetry,
  className,
}: ErrorStateProps) {
  return (
    <div className={`flex flex-col items-center justify-center text-center py-12 px-6 ${className ?? ''}`}>
      <div className="w-12 h-12 rounded-xl bg-danger-50 flex items-center justify-center text-danger-500 mb-3">
        <AlertCircle className="w-6 h-6" />
      </div>
      <h4 className="text-sm font-semibold text-navy-700">Failed to load</h4>
      <p className="text-sm text-navy-400 mt-1 max-w-xs">{message}</p>
      {onRetry && (
        <Button variant="outline" size="sm" className="mt-4" icon={<RefreshCw className="w-3.5 h-3.5" />} onClick={onRetry}>
          Retry
        </Button>
      )}
    </div>
  );
}

export function InlineError({ message, onRetry }: { message: string; onRetry?: () => void }) {
  return (
    <div className="flex items-center gap-2 text-sm text-danger-600">
      <AlertCircle className="w-4 h-4 flex-shrink-0" />
      <span className="flex-1">{message}</span>
      {onRetry && (
        <button onClick={onRetry} className="text-brand-600 hover:text-brand-700 font-medium text-xs">
          Retry
        </button>
      )}
    </div>
  );
}

export function Toast({ message, onClose }: { message: ReactNode; onClose: () => void }) {
  return (
    <div className="fixed bottom-6 right-6 z-50 bg-navy-900 text-white text-sm px-4 py-3 rounded-xl shadow-elevated animate-slideUp max-w-sm">
      <div className="flex items-center gap-3">
        <span className="flex-1">{message}</span>
        <button onClick={onClose} className="text-white/60 hover:text-white text-lg leading-none">×</button>
      </div>
    </div>
  );
}
