import { motion } from 'framer-motion';

/** خلفية الـ Hero: نقط طباعة + 3 بقع ألوان (CMY) بتتحرك ببطء */
const blobs = [
  {
    className: '-top-40 right-[-10%] h-[36rem] w-[36rem] bg-brand-magenta/25',
    animate: { x: [0, -90, 40, 0], y: [0, 70, -30, 0], scale: [1, 1.15, 0.95, 1] },
    duration: 20,
  },
  {
    className: 'top-1/3 left-[-15%] h-[32rem] w-[32rem] bg-brand-cyan/20',
    animate: { x: [0, 120, 30, 0], y: [0, -60, 50, 0], scale: [1, 0.9, 1.1, 1] },
    duration: 24,
  },
  {
    className: 'bottom-[-20%] left-1/3 h-[28rem] w-[28rem] bg-brand-yellow/15',
    animate: { x: [0, -60, 80, 0], y: [0, -40, 20, 0], scale: [1, 1.2, 1, 1] },
    duration: 18,
  },
];

export function HeroBackground() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      <div className="halftone absolute inset-0 text-paper/[0.09] [mask-image:radial-gradient(ellipse_60%_55%_at_50%_40%,black,transparent)]" />
      {blobs.map((blob) => (
        <motion.div
          key={blob.className}
          className={`absolute rounded-full blur-[120px] ${blob.className}`}
          animate={blob.animate}
          transition={{ duration: blob.duration, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink to-transparent" />
    </div>
  );
}
