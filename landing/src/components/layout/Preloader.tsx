import { AnimatePresence, animate, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { useAppDispatch, useAppSelector } from '@/app/hooks';
import { LogoMark, Wordmark } from '@/components/ui/Logo';
import { site } from '@/config/site';
import { finishIntro } from '@/features/ui/uiSlice';
import { ease, easeInOut } from '@/lib/motion';

/**
 * شاشة البداية: لوجو ميركادو بيترسم (الدايرة ← حرف M ← النقطة ← الاسم)،
 * عدّاد من 0 لـ 100، وبعدين الشاشة كلها بتطلع لفوق زي الستارة.
 */
export function Preloader() {
  const dispatch = useAppDispatch();
  const introDone = useAppSelector((state) => state.ui.introDone);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const controls = animate(0, 100, {
      duration: 2.6,
      ease: easeInOut,
      onUpdate: (value) => setProgress(Math.round(value)),
      onComplete: () => {
        setTimeout(() => dispatch(finishIntro()), 300);
      },
    });
    return () => controls.stop();
  }, [dispatch]);

  return (
    <AnimatePresence>
      {!introDone && (
        <motion.div
          key="preloader"
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-paper text-ink"
          exit={{ y: '-100%' }}
          transition={{ duration: 0.9, ease: easeInOut }}
        >
          <div className="halftone absolute inset-0 text-ink/[0.07] [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)]" />

          <motion.div
            className="relative flex flex-col items-center"
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.4 }}
          >
            <LogoMark draw className="w-28 drop-shadow-[0_20px_30px_rgba(226,38,143,0.35)] sm:w-32" />
            <Wordmark draw delay={1.2} className="mt-8 w-56 text-ink sm:w-72" />
            <motion.p
              dir="ltr"
              className="mt-4 text-[10px] font-bold tracking-[0.25em] text-brand-teal sm:text-xs"
              initial={{ opacity: 0, letterSpacing: '0.6em' }}
              animate={{ opacity: 1, letterSpacing: '0.25em' }}
              transition={{ duration: 1, delay: 1.8, ease }}
            >
              {site.latinTagline}
            </motion.p>
          </motion.div>

          <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6 sm:p-10">
            <span className="text-sm font-medium text-ink/55">{site.tagline}</span>
            <span dir="ltr" className="font-display text-5xl font-black tabular-nums text-ink sm:text-7xl">
              {progress}
              <span className="text-brand-pink">%</span>
            </span>
          </div>

          <div className="absolute inset-x-0 bottom-0 h-1.5 bg-ink/10">
            <div
              className="h-full origin-right bg-gradient-to-l from-brand-pink to-brand-teal"
              style={{ transform: `scaleX(${progress / 100})` }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
