import { motion } from 'framer-motion';
import { forwardRef, type MouseEvent } from 'react';
import { Icon } from '@/components/ui/Icon';
import { ease } from '@/lib/motion';
import { cn } from '@/lib/utils';
import type { BrandColor, Service } from '@/types';

const colors: Record<BrandColor, { bg: string; glow: string }> = {
  cyan: { bg: 'bg-brand-cyan', glow: 'rgba(30, 200, 242, 0.16)' },
  magenta: { bg: 'bg-brand-magenta', glow: 'rgba(255, 46, 136, 0.16)' },
  yellow: { bg: 'bg-brand-yellow', glow: 'rgba(255, 212, 59, 0.14)' },
};

/** كارت الخدمة: فيه "كشاف" نور بيمشي مع الماوس */
export const ServiceCard = forwardRef<HTMLElement, { service: Service; index: number }>(
  function ServiceCard({ service, index }, ref) {
    const color = colors[service.color];

    const handleMove = (event: MouseEvent<HTMLElement>) => {
      const rect = event.currentTarget.getBoundingClientRect();
      event.currentTarget.style.setProperty('--x', `${event.clientX - rect.left}px`);
      event.currentTarget.style.setProperty('--y', `${event.clientY - rect.top}px`);
    };

    return (
      <motion.article
        ref={ref}
        layout
        initial={{ opacity: 0, y: 40, scale: 0.95 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, margin: '-40px' }}
        exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.25 } }}
        transition={{ duration: 0.7, delay: (index % 4) * 0.08, ease, layout: { duration: 0.6, ease } }}
        onMouseMove={handleMove}
        style={{ '--glow': color.glow } as Record<string, string>}
        className="group relative flex min-h-[19rem] flex-col overflow-hidden rounded-3xl border border-paper/10 bg-ink-800/80 p-7 transition-colors duration-500 hover:border-paper/25"
      >
        <div
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{ background: 'radial-gradient(380px circle at var(--x) var(--y), var(--glow), transparent 65%)' }}
        />

        <div className="relative flex items-start justify-between">
          <span
            className={cn(
              'grid h-14 w-14 place-items-center rounded-2xl text-ink transition-transform duration-500 group-hover:-rotate-12 group-hover:scale-110',
              color.bg,
            )}
          >
            <Icon name={service.icon} size={24} />
          </span>
          <span dir="ltr" className="font-display text-sm font-bold text-paper/25">
            {String(index + 1).padStart(2, '0')}
          </span>
        </div>

        <h3 className="relative mt-8 text-xl font-bold">{service.title}</h3>
        <p className="relative mt-3 text-[15px] leading-relaxed text-paper/55">{service.description}</p>

        <div className="relative mt-auto flex flex-wrap gap-2 pt-6">
          {service.tags.map((tag) => (
            <span key={tag} className="rounded-full border border-paper/10 px-3 py-1 text-xs text-paper/60">
              {tag}
            </span>
          ))}
        </div>
      </motion.article>
    );
  },
);
