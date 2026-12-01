import type { CSSProperties, ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface MarqueeProps {
  children: ReactNode;
  /** مدة اللفّة بالثواني (أقل = أسرع) */
  speed?: number;
  reverse?: boolean;
  pauseOnHover?: boolean;
  className?: string;
}

/** شريط بيجري لا نهائي — المحتوى بيتكرر مرتين علشان اللفّة تبقى ناعمة من غير قطع */
export function Marquee({ children, speed = 40, reverse = false, pauseOnHover = false, className }: MarqueeProps) {
  return (
    <div dir="ltr" className={cn('group flex overflow-hidden', className)}>
      <div
        className={cn(
          'flex w-max shrink-0 animate-marquee',
          reverse && '[animation-direction:reverse]',
          pauseOnHover && 'group-hover:[animation-play-state:paused]',
        )}
        style={{ '--duration': `${speed}s` } as CSSProperties}
      >
        {[0, 1].map((copy) => (
          <div key={copy} aria-hidden={copy === 1} className="flex shrink-0 items-center">
            {children}
            {children}
          </div>
        ))}
      </div>
    </div>
  );
}
