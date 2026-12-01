import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import { Pause, Play } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useAppSelector } from '@/app/hooks';
import { Container } from '@/components/ui/Container';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ease, fadeUp, lineUp, stagger } from '@/lib/motion';
import { cn } from '@/lib/utils';
import { HeroBackground } from '@/sections/hero/HeroBackground';

// الفيديو معمول بـ scripts/reel (موشن جرافيك) — اتبدل بأي فيديو تاني بنفس الاسم
const videoSrc = `${import.meta.env.BASE_URL}video/mercado-reel.mp4`;
const posterSrc = `${import.meta.env.BASE_URL}video/mercado-reel-poster.jpg`;

const description = 'موشن جرافيك لهوية ميركادو: اللوجو، الخدمات، وإزاي بنحوّل الفكرة لحملة ومطبوعات.';

interface ShowreelProps {
  /** top = أول حاجة في الصفحة، section = سكشن عادي تحت الـ Hero */
  placement?: 'top' | 'section';
}

/** شوريل ميركادو: بيشتغل لوحده لما يبان بس، وبيتحرك مع الـ scroll */
export function Showreel({ placement = 'section' }: ShowreelProps) {
  const isTop = placement === 'top';
  const introDone = useAppSelector((state) => state.ui.introDone);
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(true);
  const inView = useInView(sectionRef, { margin: '-25%' });

  // تحت الـ Hero: بيكبر وانت داخل عليه — في الأول: بيصغر بهدوء وانت نازل
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: isTop ? ['start start', 'end start'] : ['start end', 'center center'],
  });
  const scale = useTransform(scrollYProgress, [0, 1], isTop ? [1, 0.9] : [0.84, 1]);
  const radius = useTransform(scrollYProgress, [0, 1], isTop ? [28, 48] : [56, 28]);

  // بيشتغل لما يظهر على الشاشة (وبعد الـ Preloader) وبيقف لما تبعد عنه
  const shouldPlay = inView && playing && (!isTop || introDone);
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (shouldPlay) video.play().catch(() => setPlaying(false));
    else video.pause();
  }, [shouldPlay]);

  return (
    <section
      ref={sectionRef}
      id="showreel"
      className={cn('relative', isTop ? 'overflow-hidden pb-16 pt-28 md:pt-32' : 'py-16 md:py-24')}
    >
      {isTop && <HeroBackground />}

      <Container className="relative">
        {isTop ? <TopHeading active={introDone} /> : <SectionHeader />}

        <motion.div
          style={{ scale, borderRadius: radius }}
          initial={isTop ? { opacity: 0, y: 80 } : false}
          animate={isTop && introDone ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 1.1, delay: 0.35, ease }}
          className={cn(
            'relative overflow-hidden border border-paper/10 bg-paper shadow-2xl shadow-black/50',
            // في الأول: الفيديو كله يبان في أول شاشة
            isTop ? 'mx-auto mt-8 max-w-[calc((100svh-21rem)*16/9)]' : 'mt-12',
          )}
        >
          <video
            ref={videoRef}
            src={videoSrc}
            poster={posterSrc}
            muted
            loop
            playsInline
            preload="metadata"
            className="block aspect-video w-full"
          />

          <button
            onClick={() => setPlaying((value) => !value)}
            className="absolute bottom-4 left-4 flex h-11 items-center gap-2 rounded-full bg-ink/75 px-4 text-sm font-semibold text-white backdrop-blur transition-colors hover:bg-brand-pink sm:bottom-6 sm:left-6"
          >
            {playing ? <Pause size={16} className="fill-current" /> : <Play size={16} className="fill-current" />}
            {playing ? 'إيقاف' : 'تشغيل'}
          </button>
        </motion.div>
      </Container>
    </section>
  );
}

/** العنوان لما الفيديو سكشن عادي */
function SectionHeader() {
  return (
    <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
      <SectionHeading eyebrow="شوريل" title="ميركادو في 15 ثانية" highlight="15 ثانية" />
      <Reveal delay={0.2}>
        <p className="max-w-sm leading-relaxed text-paper/60">{description}</p>
      </Reveal>
    </div>
  );
}

/** العنوان لما الفيديو أول حاجة: بيدخل بعد الـ Preloader زي الـ Hero */
function TopHeading({ active }: { active: boolean }) {
  return (
    <motion.div
      className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between"
      initial="hidden"
      animate={active ? 'show' : 'hidden'}
      variants={stagger(0.12, 0.1)}
    >
      <div>
        <motion.span
          variants={fadeUp}
          className="inline-flex items-center gap-2 rounded-full border border-paper/15 bg-paper/5 px-4 py-2 text-sm font-medium text-paper/80 backdrop-blur"
        >
          <span className="h-2 w-2 rounded-full bg-brand-teal" />
          ميركادو — دعاية، تسويق، وطباعة
        </motion.span>
        <h1 className="mt-5 text-4xl font-black leading-[1.2] sm:text-5xl lg:text-6xl">
          <span className="-mt-[0.2em] block overflow-hidden pb-[0.12em] pt-[0.2em]">
            <motion.span className="block" variants={lineUp}>
              ميركادو في <span className="text-brand-pink">15 ثانية</span>
            </motion.span>
          </span>
        </h1>
      </div>
      <motion.p variants={fadeUp} className="max-w-sm leading-relaxed text-paper/60">
        {description}
      </motion.p>
    </motion.div>
  );
}
