import { site } from '@/config/site';
import { cn } from '@/lib/utils';

/** اللوجو: 3 نقط (Cyan / Magenta / Yellow) فوق بعض + اسم الشركة */
export function Logo({ className, compact = false }: { className?: string; compact?: boolean }) {
  return (
    <span className={cn('inline-flex items-center gap-2.5', className)}>
      <span className="relative isolate h-8 w-8 shrink-0">
        <span className="absolute left-0 top-0.5 h-5 w-5 rounded-full bg-brand-cyan mix-blend-screen" />
        <span className="absolute right-0 top-0.5 h-5 w-5 rounded-full bg-brand-magenta mix-blend-screen" />
        <span className="absolute bottom-0 left-1.5 h-5 w-5 rounded-full bg-brand-yellow mix-blend-screen" />
      </span>
      {!compact && (
        <span className="font-display text-2xl font-extrabold leading-none tracking-tight">
          {site.name}
          <span className="text-brand-magenta">.</span>
        </span>
      )}
    </span>
  );
}
