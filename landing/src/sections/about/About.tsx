import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { useRef } from 'react';
import { useGetStatsQuery } from '@/api/landingApi';
import { Container } from '@/components/ui/Container';
import { Counter } from '@/components/ui/Counter';
import { Reveal } from '@/components/ui/Reveal';
import { Skeleton } from '@/components/ui/Skeleton';
import { site } from '@/config/site';
import { cn } from '@/lib/utils';

const highlightColors = ['text-brand-yellow', 'text-brand-magenta', 'text-brand-cyan'];
const statColors = ['text-brand-cyan', 'text-brand-magenta', 'text-brand-yellow', 'text-paper'];

export function About() {
  const { data: stats, isLoading } = useGetStatsQuery();

  return (
    <section id="about" className="relative py-24 md:py-36">
      <Container>
        <Reveal>
          <span className="inline-flex items-center gap-2 rounded-full border border-paper/15 px-3.5 py-1.5 text-sm font-medium text-paper/80">
            <span className="h-2 w-2 animate-pulse rounded-full bg-brand-magenta" />
            مين إحنا
          </span>
        </Reveal>

        <ScrollRevealText text={site.about} />

        <div className="mt-20 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-5">
          {isLoading || !stats
            ? Array.from({ length: 4 }).map((_, index) => <Skeleton key={index} className="h-40" />)
            : stats.map((stat, index) => (
                <Reveal key={stat.id} delay={index * 0.1}>
                  <div className="group h-full rounded-3xl border border-paper/10 bg-ink-800/60 p-6 transition-colors duration-500 hover:border-paper/25 md:p-8">
                    <Counter
                      value={stat.value}
                      prefix={stat.prefix}
                      suffix={stat.suffix}
                      className={cn('block font-display text-4xl font-black md:text-6xl', statColors[index % 4])}
                    />
                    <p className="mt-3 text-sm text-paper/55 md:text-base">{stat.label}</p>
                  </div>
                </Reveal>
              ))}
        </div>
      </Container>
    </section>
  );
}

/** النص بيتلوّن كلمة كلمة وانت بتعمل scroll — الكلمة اللي بين *نجمتين* بتاخد لون */
function ScrollRevealText({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.4'] });
  const words = text.split(' ');
  let highlightIndex = 0;

  return (
    <p
      ref={ref}
      className="mt-8 max-w-6xl font-display text-[1.75rem] font-bold leading-[1.5] sm:text-4xl md:text-5xl md:leading-[1.45] lg:text-[3.4rem]"
    >
      {words.map((word, index) => {
        const isHighlighted = word.includes('*');
        const color = isHighlighted ? highlightColors[highlightIndex++ % highlightColors.length] : undefined;
        const start = index / words.length;
        return (
          <Word key={index} progress={scrollYProgress} range={[start, start + 1 / words.length]} className={color}>
            {word.replace(/\*/g, '')}
          </Word>
        );
      })}
    </p>
  );
}

function Word({
  children,
  progress,
  range,
  className,
}: {
  children: string;
  progress: MotionValue<number>;
  range: [number, number];
  className?: string;
}) {
  const opacity = useTransform(progress, range, [0.12, 1]);
  return (
    <motion.span style={{ opacity }} className={cn('me-[0.28em] inline-block', className)}>
      {children}
    </motion.span>
  );
}
