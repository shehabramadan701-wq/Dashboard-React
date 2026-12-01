import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useGetTestimonialsQuery } from '@/api/landingApi';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Skeleton } from '@/components/ui/Skeleton';
import { ease } from '@/lib/motion';

const AUTOPLAY_MS = 6000;

// الحالة دي محلية (useState) لأن مفيش component تاني محتاجها — مش كل حاجة لازم تبقى في Redux
export function Testimonials() {
  const { data: testimonials = [], isLoading } = useGetTestimonialsQuery();
  const [[index, direction], setSlide] = useState<[number, number]>([0, 1]);
  const [paused, setPaused] = useState(false);

  const count = testimonials.length;
  const go = (step: number) => setSlide(([current]) => [(current + step + count) % count, step]);

  useEffect(() => {
    if (paused || count === 0) return;
    const timer = setTimeout(() => setSlide(([current]) => [(current + 1) % count, 1]), AUTOPLAY_MS);
    return () => clearTimeout(timer);
  }, [index, paused, count]);

  const testimonial = testimonials[index];

  return (
    <section
      id="testimonials"
      className="relative mx-2 overflow-hidden rounded-[2rem] bg-gradient-to-bl from-brand-pink-deep to-brand-pink-dark py-20 text-white md:mx-4 md:rounded-[3rem] md:py-28"
    >
      {/* إضاءة خفيفة + نقط بدل اللون الفاقع */}
      <div aria-hidden className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-brand-pink/40 blur-[110px]" />
      <div aria-hidden className="halftone absolute inset-0 text-white/[0.05]" />
      <Quote aria-hidden className="absolute -bottom-16 -left-10 h-80 w-80 rotate-180 text-white/[0.06]" />

      <Container className="relative">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeading tone="brand" size="md" eyebrow="آراء العملاء" title="كلامهم أحلى من كلامنا" highlight="كلامهم" />
          <div className="flex gap-3">
            <NavButton label="السابق" onClick={() => go(-1)}>
              <ChevronRight size={22} />
            </NavButton>
            <NavButton label="التالي" onClick={() => go(1)}>
              <ChevronLeft size={22} />
            </NavButton>
          </div>
        </div>

        <div
          className="relative mt-12 min-h-[16rem] md:min-h-[14rem]"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {isLoading || !testimonial ? (
            <Skeleton className="h-64 bg-white/15" />
          ) : (
            <AnimatePresence mode="wait" custom={direction}>
              <motion.figure
                key={testimonial.id}
                custom={direction}
                initial={{ opacity: 0, x: -60 * direction, filter: 'blur(6px)' }}
                animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, x: 60 * direction, filter: 'blur(6px)' }}
                transition={{ duration: 0.6, ease }}
              >
                <div className="flex gap-1">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} size={16} className="fill-current text-brand-pink-soft" />
                  ))}
                </div>
                <blockquote className="mt-5 max-w-4xl font-display text-xl font-semibold leading-[1.7] md:text-[1.75rem] md:leading-[1.6]">
                  “{testimonial.quote}”
                </blockquote>
                <figcaption className="mt-8 flex items-center gap-4">
                  <span className="grid h-12 w-12 place-items-center rounded-full bg-white font-display text-lg font-black text-brand-pink-deep">
                    {testimonial.name.replace('د. ', '').charAt(0)}
                  </span>
                  <div>
                    <p className="font-bold">{testimonial.name}</p>
                    <p className="text-sm text-white/75">
                      {testimonial.role} · {testimonial.company}
                    </p>
                  </div>
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          )}
        </div>

        {/* مؤشر التقدّم */}
        <div className="mt-12 flex gap-2">
          {testimonials.map((item, i) => (
            <button
              key={item.id}
              aria-label={`رأي ${i + 1}`}
              onClick={() => setSlide([i, i > index ? 1 : -1])}
              className="h-1.5 w-12 overflow-hidden rounded-full bg-white/25"
            >
              {i === index && (
                <motion.span
                  key={`${index}-${paused}`}
                  className="block h-full origin-right rounded-full bg-white"
                  initial={{ scaleX: paused ? 1 : 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: paused ? 0 : AUTOPLAY_MS / 1000, ease: 'linear' }}
                />
              )}
              {i < index && <span className="block h-full rounded-full bg-white/60" />}
            </button>
          ))}
        </div>
      </Container>
    </section>
  );
}

function NavButton({ children, label, onClick }: { children: React.ReactNode; label: string; onClick: () => void }) {
  return (
    <motion.button
      onClick={onClick}
      aria-label={label}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.92 }}
      className="grid h-12 w-12 place-items-center rounded-full border border-white/40 transition-colors hover:border-white hover:bg-white hover:text-brand-pink-deep"
    >
      {children}
    </motion.button>
  );
}
