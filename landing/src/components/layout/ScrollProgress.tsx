import { motion, useScroll, useSpring } from 'framer-motion';

/** خط رفيع فوق الصفحة بيوضّح انت وصلت لفين */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <motion.div
      aria-hidden
      className="fixed inset-x-0 top-0 z-[55] h-[3px] origin-right bg-gradient-to-l from-brand-cyan via-brand-magenta to-brand-yellow"
      style={{ scaleX }}
    />
  );
}
