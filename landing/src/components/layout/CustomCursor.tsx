import { AnimatePresence, motion, useMotionValue, useSpring } from 'framer-motion';
import { useEffect, useState } from 'react';
import { useMediaQuery } from '@/hooks/useMediaQuery';

/**
 * دايرة بتمشي ورا الماوس (للكمبيوتر بس).
 * بتكبر فوق اللينكات والزراير، ولو العنصر عليه data-cursor="نص" بتعرض النص ده.
 */
export function CustomCursor() {
  const hasMouse = useMediaQuery('(pointer: fine)');
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 350, damping: 30, mass: 0.6 });
  const ringY = useSpring(y, { stiffness: 350, damping: 30, mass: 0.6 });

  const [hovering, setHovering] = useState(false);
  const [label, setLabel] = useState<string | null>(null);

  useEffect(() => {
    if (!hasMouse) return;

    const onMove = (event: PointerEvent) => {
      x.set(event.clientX);
      y.set(event.clientY);
    };
    const onOver = (event: PointerEvent) => {
      const target = (event.target as HTMLElement).closest<HTMLElement>(
        'a, button, input, textarea, select, label, [data-cursor]',
      );
      setHovering(Boolean(target));
      setLabel(target?.dataset.cursor ?? null);
    };

    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerover', onOver);
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerover', onOver);
    };
  }, [hasMouse, x, y]);

  if (!hasMouse) return null;

  return (
    <>
      <motion.div
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[90] -ml-1 -mt-1 h-2 w-2 rounded-full bg-brand-yellow"
        style={{ x, y }}
        animate={{ scale: label ? 0 : 1 }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[90] -ml-5 -mt-5 grid h-10 w-10 place-items-center rounded-full border"
        style={{ x: ringX, y: ringY }}
        animate={{
          scale: label ? 2.4 : hovering ? 1.6 : 1,
          backgroundColor: label ? 'rgba(255,212,59,1)' : 'rgba(255,212,59,0)',
          borderColor: label ? 'rgba(255,212,59,0)' : 'rgba(245,240,230,0.5)',
        }}
        transition={{ type: 'spring', stiffness: 300, damping: 25 }}
      >
        <AnimatePresence>
          {label && (
            <motion.span
              className="text-[6px] font-bold text-ink"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.5 }}
            >
              {label}
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>
    </>
  );
}
