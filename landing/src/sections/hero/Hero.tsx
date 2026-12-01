import { AnimatePresence, motion, useInView, useScroll, useTransform } from 'framer-motion';
import { ArrowLeft, Play, Star } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useAppSelector } from '@/app/hooks';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { Magnetic } from '@/components/ui/Magnetic';
import { site } from '@/config/site';
import { ease, fadeUp, lineUp, stagger } from '@/lib/motion';
import { scrollToSection } from '@/lib/scroll';
import { HeroBackground } from '@/sections/hero/HeroBackground';
import { HeroVisual } from '@/sections/hero/HeroVisual';

const { hero } = site;

export function Hero() {
  const introDone = useAppSelector((state) => state.ui.introDone);
  const sectionRef = useRef<HTMLElement>(null);
  // الحركة بتبدأ لما الـ Preloader يخلص والسكشن يبان (لو مش أول حاجة في الصفحة)
  const inView = useInView(sectionRef, { once: true, amount: 0.25 });
  const active = introDone && inView;

  // وانت نازل: المحتوى بيتحرك أبطأ ويختفي بهدوء
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] });
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  return (
    <section ref={sectionRef} id="top" className="relative flex min-h-[100svh] items-center overflow-hidden pb-20 pt-32">
      <HeroBackground />

      <Container className="relative grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.15fr_1fr]">
        <motion.div
          style={{ y: contentY, opacity: contentOpacity }}
          initial="hidden"
          animate={active ? 'show' : 'hidden'}
          variants={stagger(0.12, 0.15)}
        >
          <motion.span
            variants={fadeUp}
            className="inline-flex items-center gap-2 rounded-full border border-paper/15 bg-paper/5 px-4 py-2 text-sm font-medium text-paper/80 backdrop-blur"
          >
            <span className="h-2 w-2 rounded-full bg-brand-teal" />
            {hero.badge}
          </motion.span>

          <h1 className="mt-7 text-[2.3rem] font-black leading-[1.2] sm:text-6xl xl:text-7xl">
            {hero.titleLines.map((line) => (
              <span key={line} className="-mt-[0.2em] block overflow-hidden pb-[0.12em] pt-[0.2em]">
                <motion.span className="block" variants={lineUp}>
                  {line}
                </motion.span>
              </span>
            ))}
            <motion.span className="mt-2 block" variants={fadeUp}>
              <RotatingWord words={hero.rotatingWords} />
            </motion.span>
          </h1>

          <motion.p variants={fadeUp} className="mt-7 max-w-xl text-lg leading-relaxed text-paper/65">
            {hero.description}
          </motion.p>

          <motion.div variants={fadeUp} className="mt-9 flex flex-wrap items-center gap-4">
            <Magnetic>
              <Button size="lg" icon={<ArrowLeft size={18} />} onClick={() => scrollToSection('contact')}>
                {hero.primaryCta}
              </Button>
            </Magnetic>
            <Button variant="outline" size="lg" onClick={() => scrollToSection('showreel')}>
              <Play size={16} className="fill-current" />
              {hero.secondaryCta}
            </Button>
          </motion.div>

          <motion.div variants={fadeUp} className="mt-12 flex items-center gap-4">
            <div className="flex -space-x-3 space-x-reverse">
              {['bg-brand-teal', 'bg-brand-pink', 'bg-brand-gray', 'bg-paper'].map((color, index) => (
                <span
                  key={color}
                  className={`grid h-10 w-10 place-items-center rounded-full border-2 border-ink text-xs font-bold text-ink ${color}`}
                >
                  {['م', 'ك', 'س', '+'][index]}
                </span>
              ))}
            </div>
            <div className="text-sm">
              <div className="flex items-center gap-1 text-brand-pink">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star key={index} size={14} className="fill-current" />
                ))}
                <span dir="ltr" className="ms-1 font-semibold text-paper">
                  4.9
                </span>
              </div>
              <p className="mt-0.5 text-paper/55">عملاء كتير وثقوا فينا</p>
            </div>
          </motion.div>
        </motion.div>

        <HeroVisual active={active} />
      </Container>
    </section>
  );
}

/** الكلمة اللي بتتغير جوه البيل البينك */
function RotatingWord({ words }: { words: string[] }) {
  const [index, setIndex] = useState(0);
  const longest = words.reduce((a, b) => (b.length > a.length ? b : a), '');

  useEffect(() => {
    const id = setInterval(() => setIndex((current) => (current + 1) % words.length), 2600);
    return () => clearInterval(id);
  }, [words.length]);

  return (
    <span className="relative inline-grid -rotate-2 overflow-hidden rounded-2xl bg-brand-pink px-5 pb-3 pt-1 leading-[1.25] text-white shadow-[0_20px_60px_-15px_rgba(226,38,143,0.6)]">
      {/* كلمة مخفية بتحدد عرض البيل علشان ميتهزّش */}
      <span className="invisible col-start-1 row-start-1">{longest}</span>
      <AnimatePresence initial={false}>
        <motion.span
          key={words[index]}
          className="col-start-1 row-start-1 text-center"
          initial={{ y: '100%', opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: '-100%', opacity: 0 }}
          transition={{ duration: 0.6, ease }}
        >
          {words[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
