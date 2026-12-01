import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { useLayoutEffect, useRef, useState } from 'react';
import { useGetProcessQuery } from '@/api/landingApi';
import { Container } from '@/components/ui/Container';
import { Icon } from '@/components/ui/Icon';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { cn } from '@/lib/utils';
import type { BrandColor, ProcessStep } from '@/types';

const colors: Record<BrandColor, { text: string; bg: string; border: string }> = {
  cyan: { text: 'text-brand-cyan', bg: 'bg-brand-cyan', border: 'group-hover:border-brand-cyan/50' },
  magenta: { text: 'text-brand-magenta', bg: 'bg-brand-magenta', border: 'group-hover:border-brand-magenta/50' },
  yellow: { text: 'text-brand-yellow', bg: 'bg-brand-yellow', border: 'group-hover:border-brand-yellow/50' },
};

/**
 * السكشن بيثبت مكانه، والـ scroll العمودي بيحرّك الخطوات بالعرض.
 * طول السكشن = طول الشاشة + المسافة اللي الكروت محتاجة تتحركها.
 */
export function Process() {
  const { data: steps = [] } = useGetProcessQuery();
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);

  useLayoutEffect(() => {
    const measure = () => {
      const track = trackRef.current;
      if (track) setDistance(Math.max(0, track.scrollWidth - window.innerWidth));
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [steps.length]);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end end'] });
  // الصفحة عربي (RTL) فالكروت بتتحرك ناحية اليمين
  const x = useTransform(scrollYProgress, (value) => value * distance);
  const progress = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  return (
    <section
      ref={sectionRef}
      id="process"
      className="relative"
      style={{ height: `calc(100vh + ${distance}px)` }}
    >
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden py-20">
        <Container className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="طريقتنا في الشغل"
            title="من الفكرة للتسليم في 6 خطوات"
            highlight="6 خطوات"
            className="[&_h2]:text-4xl [&_h2]:md:text-5xl"
          />
          <div className="w-full max-w-xs">
            <div className="flex justify-between text-sm text-paper/50">
              <span>البداية</span>
              <span>التسليم</span>
            </div>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-paper/10">
              <motion.div
                className="h-full origin-right rounded-full bg-gradient-to-l from-brand-cyan via-brand-magenta to-brand-yellow"
                style={{ scaleX: progress }}
              />
            </div>
          </div>
        </Container>

        <motion.div
          ref={trackRef}
          style={{ x }}
          className="mt-12 flex w-max gap-5 pe-[8vw] ps-5 sm:ps-8 xl:ps-[calc((100vw-80rem)/2+2rem)]"
        >
          {steps.map((step, index) => (
            <StepCard key={step.id} step={step} index={index} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function StepCard({ step, index }: { step: ProcessStep; index: number }) {
  const color = colors[step.color];

  return (
    <article
      className={cn(
        'group relative flex h-[22rem] w-[78vw] shrink-0 flex-col overflow-hidden rounded-[2rem] border border-paper/10 bg-ink-800 p-8 transition-colors duration-500 sm:w-[24rem]',
        color.border,
      )}
    >
      <span
        dir="ltr"
        className={cn(
          'text-outline absolute -bottom-8 -left-2 font-display text-[11rem] font-black leading-none opacity-30 transition-opacity duration-500 group-hover:opacity-60',
          color.text,
        )}
      >
        {String(index + 1).padStart(2, '0')}
      </span>

      <div className="relative flex items-center justify-between">
        <span className={cn('grid h-14 w-14 place-items-center rounded-2xl text-ink', color.bg)}>
          <Icon name={step.icon} size={24} />
        </span>
        <span className="rounded-full border border-paper/15 px-3 py-1 text-xs text-paper/60">{step.duration}</span>
      </div>

      <h3 className="relative mt-8 text-3xl font-black">{step.title}</h3>
      <p className="relative mt-3 max-w-[18rem] leading-relaxed text-paper/60">{step.description}</p>
    </article>
  );
}
