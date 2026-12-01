import type { ReactNode } from 'react';
import { Reveal } from '@/components/ui/Reveal';
import { SplitText } from '@/components/ui/SplitText';
import { cn } from '@/lib/utils';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  /** كلمة أو أكتر من العنوان تتلوّن */
  highlight?: string;
  description?: ReactNode;
  align?: 'start' | 'center';
  /** dark = على خلفية غامقة، light = على خلفية فاتحة */
  tone?: 'dark' | 'light';
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  highlight,
  description,
  align = 'start',
  tone = 'dark',
  className,
}: SectionHeadingProps) {
  const isDark = tone === 'dark';

  return (
    <div className={cn('max-w-3xl', align === 'center' && 'mx-auto text-center', className)}>
      <Reveal>
        <span
          className={cn(
            'inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-sm font-medium',
            isDark ? 'border-paper/15 text-paper/80' : 'border-ink/15 text-ink/70',
          )}
        >
          <span className="h-2 w-2 animate-pulse rounded-full bg-brand-magenta" />
          {eyebrow}
        </span>
      </Reveal>

      <h2 className="mt-5 text-4xl font-bold leading-[1.2] sm:text-5xl lg:text-6xl">
        <SplitText
          text={title}
          highlight={highlight}
          highlightClassName={isDark ? 'text-brand-yellow' : 'text-brand-magenta'}
        />
      </h2>

      {description && (
        <Reveal delay={0.15}>
          <p
            className={cn(
              'mt-5 text-lg leading-relaxed',
              isDark ? 'text-paper/60' : 'text-ink/60',
              align === 'center' && 'mx-auto max-w-2xl',
            )}
          >
            {description}
          </p>
        </Reveal>
      )}
    </div>
  );
}
