import { cn } from '@/lib/utils';
import type { ReactNode } from 'react';

type Tone = 'success' | 'warning' | 'danger' | 'info' | 'neutral' | 'brand';

interface BadgeProps {
  tone?: Tone;
  children: ReactNode;
  className?: string;
  dot?: boolean;
}

const tones: Record<Tone, string> = {
  success: 'bg-success-50 text-success-700 ring-success-500/20',
  warning: 'bg-warning-50 text-warning-700 ring-warning-500/20',
  danger: 'bg-danger-50 text-danger-700 ring-danger-500/20',
  info: 'bg-blue-50 text-blue-700 ring-blue-500/20',
  neutral: 'bg-navy-100 text-navy-600 ring-navy-400/20',
  brand: 'bg-brand-50 text-brand-700 ring-brand-500/20',
};

const dotColors: Record<Tone, string> = {
  success: 'bg-success-500',
  warning: 'bg-warning-500',
  danger: 'bg-danger-500',
  info: 'bg-blue-500',
  neutral: 'bg-navy-400',
  brand: 'bg-brand-500',
};

export function Badge({ tone = 'neutral', children, className, dot = false }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium ring-1 ring-inset',
        tones[tone],
        className
      )}
    >
      {dot && <span className={cn('w-1.5 h-1.5 rounded-full', dotColors[tone])} />}
      {children}
    </span>
  );
}

export function statusToTone(status: string): Tone {
  switch (status) {
    case 'Completed':
    case 'Excellent':
    case 'CLOSED':
      return 'success';
    case 'Pending':
    case 'Average':
    case 'IN_REVIEW':
    case 'OPEN':
      return 'warning';
    case 'Cancelled':
    case 'Bounced':
    case 'Poor':
      return 'danger';
    case 'Good':
      return 'brand';
    default:
      return 'neutral';
  }
}
