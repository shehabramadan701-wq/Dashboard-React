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
  /** dark = على خلفية غامقة، light = على خلفية فاتحة، brand = على خلفية بينك */
  tone?: 'dark' | 'light' | 'brand';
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
  const styles = tones[tone];

  return (
    <div className={cn('max-w-3xl', align === 'center' && 'mx-auto text-center', className)}>
      <Reveal>
        <span
          className={cn(
            'inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-sm font-medium',
            styles.eyebrow,
          )}
        >
          <span className={cn('h-2 w-2 rounded-full', styles.dot)} />
          {eyebrow}
        </span>
      </Reveal>

      <h2 className="mt-5 text-4xl font-bold leading-[1.2] sm:text-5xl lg:text-6xl">
        <SplitText
          text={title}
          highlight={highlight}
          highlightClassName={styles.highlight}
        />
      </h2>

      {description && (
        <Reveal delay={0.15}>
          <p
            className={cn(
              'mt-5 text-lg leading-relaxed',
              styles.description,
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

const tones = {
  dark: {
    eyebrow: 'border-paper/15 text-paper/80',
    dot: 'bg-brand-pink',
    highlight: 'text-brand-pink',
    description: 'text-paper/60',
  },
  light: {
    eyebrow: 'border-ink/15 text-ink/70',
    dot: 'bg-brand-pink',
    highlight: 'text-brand-pink',
    description: 'text-ink/60',
  },
  brand: {
    eyebrow: 'border-white/30 text-white/90',
    dot: 'bg-white',
    highlight: 'text-ink',
    description: 'text-white/80',
  },
};
