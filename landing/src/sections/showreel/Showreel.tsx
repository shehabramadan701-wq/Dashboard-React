import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import { Pause, Play } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Container } from '@/components/ui/Container';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';

// الفيديو معمول بـ scripts/reel (موشن جرافيك) — اتبدل بأي فيديو تاني بنفس الاسم
const videoSrc = `${import.meta.env.BASE_URL}video/mercado-reel.mp4`;
const posterSrc = `${import.meta.env.BASE_URL}video/mercado-reel-poster.jpg`;

/** شوريل ميركادو: الفيديو بيكبر وانت داخل عليه، وبيشتغل لوحده لما يبان بس */
export function Showreel() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(true);
  const inView = useInView(sectionRef, { margin: '-25%' });

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start end', 'center center'] });
  const scale = useTransform(scrollYProgress, [0, 1], [0.84, 1]);
  const radius = useTransform(scrollYProgress, [0, 1], [56, 28]);

  // بيشتغل لما يظهر على الشاشة وبيقف لما تبعد عنه (علشان الأداء)
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (inView && playing) video.play().catch(() => setPlaying(false));
    else video.pause();
  }, [inView, playing]);

  return (
    <section ref={sectionRef} id="showreel" className="relative py-16 md:py-24">
      <Container>
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading eyebrow="شوريل" title="ميركادو في 15 ثانية" highlight="15 ثانية" />
          <Reveal delay={0.2}>
            <p className="max-w-sm leading-relaxed text-paper/60">
              موشن جرافيك لهوية ميركادو: اللوجو، الخدمات، وإزاي بنحوّل الفكرة لحملة ومطبوعات.
            </p>
          </Reveal>
        </div>

        <motion.div
          style={{ scale, borderRadius: radius }}
          className="relative mt-12 overflow-hidden border border-paper/10 bg-paper shadow-2xl shadow-black/50"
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
