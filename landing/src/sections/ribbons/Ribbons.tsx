import { motion, useScroll, useTransform } from 'framer-motion';
import { Asterisk } from 'lucide-react';
import { useRef } from 'react';
import { Marquee } from '@/components/ui/Marquee';
import { site } from '@/config/site';

/** شريطين بيجروا عكس بعض ومايلين — شكل "شريط الطباعة" */
export function Ribbons() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const shiftA = useTransform(scrollYProgress, [0, 1], [-120, 120]);
  const shiftB = useTransform(scrollYProgress, [0, 1], [120, -120]);

  const items = site.ribbon.map((word) => (
    <span key={word} className="flex items-center gap-6 px-6 font-display text-2xl font-extrabold md:text-4xl">
      {word}
      <Asterisk className="h-7 w-7 md:h-9 md:w-9" strokeWidth={3} />
    </span>
  ));

  return (
    <section ref={ref} aria-label="خدماتنا باختصار" className="relative z-10 py-12 md:py-20">
      <motion.div style={{ x: shiftA, rotate: 3 }} className="-mx-10 bg-brand-magenta py-3 text-ink md:py-4">
        <Marquee speed={55} reverse>
          {items}
        </Marquee>
      </motion.div>
      <motion.div
        style={{ x: shiftB, rotate: -2 }}
        className="relative -mx-10 -mt-12 bg-brand-yellow py-3 text-ink shadow-[0_25px_60px_-15px_rgba(0,0,0,0.7)] md:-mt-16 md:py-4"
      >
        <Marquee speed={45}>{items}</Marquee>
      </motion.div>
    </section>
  );
}
