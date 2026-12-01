import { AnimatePresence, animate, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { useAppDispatch, useAppSelector } from '@/app/hooks';
import { site } from '@/config/site';
import { finishIntro } from '@/features/ui/uiSlice';
import { ease, easeInOut } from '@/lib/motion';

/**
 * شاشة البداية: 3 دواير (C / M / Y) بيتقابلوا في النص زي حبر الطباعة،
 * عدّاد من 0 لـ 100، وبعدين الشاشة كلها بتطلع لفوق زي الستارة.
 */
const inks = [
  { color: 'bg-brand-cyan', from: { x: -160, y: 90 }, to: { x: -30, y: 18 } },
  { color: 'bg-brand-magenta', from: { x: 160, y: 90 }, to: { x: 30, y: 18 } },
  { color: 'bg-brand-yellow', from: { x: 0, y: -150 }, to: { x: 0, y: -34 } },
];

export function Preloader() {
  const dispatch = useAppDispatch();
  const introDone = useAppSelector((state) => state.ui.introDone);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const controls = animate(0, 100, {
      duration: 2.2,
      ease: easeInOut,
      onUpdate: (value) => setProgress(Math.round(value)),
      onComplete: () => {
        setTimeout(() => dispatch(finishIntro()), 350);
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
          exit={{ y: '-100%', borderBottomLeftRadius: '50%', borderBottomRightRadius: '50%' }}
          transition={{ duration: 1, ease: easeInOut }}
        >
          <div className="relative isolate h-40 w-40">
            {inks.map((ink, index) => (
              <motion.span
                key={ink.color}
                className={`absolute left-1/2 top-1/2 -ml-14 -mt-14 h-28 w-28 rounded-full mix-blend-multiply ${ink.color}`}
                initial={{ ...ink.from, scale: 0, opacity: 0 }}
                animate={{ ...ink.to, scale: 1, opacity: 1 }}
                transition={{ duration: 1.4, delay: 0.15 * index, ease }}
              />
            ))}
          </div>

          <motion.p
            className="mt-10 font-display text-4xl font-black"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6, ease }}
          >
            {site.name}
            <span className="text-brand-magenta">.</span>
          </motion.p>

          <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6 sm:p-10">
            <span className="text-sm font-medium text-ink/60">{site.tagline}</span>
            <span dir="ltr" className="font-display text-6xl font-black tabular-nums sm:text-8xl">
              {progress}
              <span className="text-brand-magenta">%</span>
            </span>
          </div>

          {/* خط التقدّم */}
          <div className="absolute inset-x-0 bottom-0 h-1.5 bg-ink/10">
            <div
              className="h-full origin-right bg-gradient-to-l from-brand-cyan via-brand-magenta to-brand-yellow"
              style={{ transform: `scaleX(${progress / 100})` }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
