import { Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';

export function Loader({ className, label }: { className?: string; label?: string }) {
  return (
    <div className={cn('flex items-center justify-center gap-2 text-navy-400 py-8', className)}>
      <Loader2 className="w-5 h-5 animate-spin text-brand-500" />
      {label && <span className="text-sm">{label}</span>}
    </div>
  );
}

export function FullLoader({ label }: { label?: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 gap-3">
      <Loader2 className="w-7 h-7 animate-spin text-brand-500" />
      {label && <span className="text-sm text-navy-400">{label}</span>}
    </div>
  );
}
