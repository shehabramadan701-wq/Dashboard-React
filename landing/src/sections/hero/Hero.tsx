import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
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

  // وانت نازل: المحتوى بينزل أبطأ ويختفي (parallax)
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] });
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 180]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  return (
    <section ref={sectionRef} id="top" className="relative flex min-h-[100svh] items-center overflow-hidden pb-24 pt-32">
      <HeroBackground />

      <Container className="relative grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.15fr_1fr]">
        <motion.div
          style={{ y: contentY, opacity: contentOpacity }}
          initial="hidden"
          animate={introDone ? 'show' : 'hidden'}
          variants={stagger(0.12, 0.15)}
        >
          <motion.span
            variants={fadeUp}
            className="inline-flex items-center gap-2 rounded-full border border-paper/15 bg-paper/5 px-4 py-2 text-sm font-medium text-paper/80 backdrop-blur"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-yellow opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-yellow" />
            </span>
            {hero.badge}
          </motion.span>

          <h1 className="mt-7 text-[2.7rem] font-black leading-[1.2] sm:text-6xl xl:text-7xl">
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
            <Button variant="outline" size="lg" onClick={() => scrollToSection('work')}>
              <Play size={16} className="fill-current" />
              {hero.secondaryCta}
            </Button>
          </motion.div>

          <motion.div variants={fadeUp} className="mt-12 flex items-center gap-4">
            <div className="flex -space-x-3 space-x-reverse">
              {['bg-brand-cyan', 'bg-brand-magenta', 'bg-brand-yellow', 'bg-paper'].map((color, index) => (
                <span
                  key={color}
                  className={`grid h-10 w-10 place-items-center rounded-full border-2 border-ink text-xs font-bold text-ink ${color}`}
                >
                  {['م', 'ك', 'س', '+'][index]}
                </span>
              ))}
            </div>
            <div className="text-sm">
              <div className="flex items-center gap-1 text-brand-yellow">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star key={index} size={14} className="fill-current" />
                ))}
                <span dir="ltr" className="ms-1 font-semibold text-paper">
                  4.9
                </span>
              </div>
              <p className="mt-0.5 text-paper/55">أكتر من 850 عميل وثقوا فينا</p>
            </div>
          </motion.div>
        </motion.div>

        <HeroVisual active={introDone} />
      </Container>

      <ScrollHint visible={introDone} />
    </section>
  );
}

/** الكلمة اللي بتتغير جوه البيل الأصفر */
function RotatingWord({ words }: { words: string[] }) {
  const [index, setIndex] = useState(0);
  const longest = words.reduce((a, b) => (b.length > a.length ? b : a), '');

  useEffect(() => {
    const id = setInterval(() => setIndex((current) => (current + 1) % words.length), 2400);
    return () => clearInterval(id);
  }, [words.length]);

  return (
    <span className="relative inline-grid -rotate-2 overflow-hidden rounded-2xl bg-brand-yellow px-5 pb-3 pt-1 leading-[1.25] text-ink shadow-[0_20px_60px_-15px_rgba(255,212,59,0.5)]">
      {/* كلمة مخفية بتحدد عرض البيل علشان ميتهزّش */}
      <span className="invisible col-start-1 row-start-1">{longest}</span>
      <AnimatePresence initial={false}>
        <motion.span
          key={words[index]}
          className="col-start-1 row-start-1 text-center"
          initial={{ y: '100%', opacity: 0, rotate: 6 }}
          animate={{ y: 0, opacity: 1, rotate: 0 }}
          exit={{ y: '-100%', opacity: 0, rotate: -6 }}
          transition={{ duration: 0.6, ease }}
        >
          {words[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

function ScrollHint({ visible }: { visible: boolean }) {
  return (
    <motion.button
      onClick={() => scrollToSection('about')}
      className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-xs text-paper/50 md:flex"
      initial={{ opacity: 0 }}
      animate={{ opacity: visible ? 1 : 0 }}
      transition={{ delay: 1.2, duration: 0.8 }}
    >
      <span className="flex h-10 w-6 justify-center rounded-full border border-paper/30 pt-2">
        <motion.span
          className="h-2 w-1 rounded-full bg-paper/70"
          animate={{ y: [0, 12, 0], opacity: [1, 0, 1] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        />
      </span>
      انزل لتحت
    </motion.button>
  );
}
