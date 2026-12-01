import { motion, useMotionValue, useSpring, useTransform, type MotionValue } from 'framer-motion';
import { Sparkles, TrendingUp, Truck } from 'lucide-react';
import { useEffect, type ReactNode } from 'react';
import { Logo } from '@/components/ui/Logo';
import { ease } from '@/lib/motion';
import { cn } from '@/lib/utils';

type Mouse = { x: MotionValue<number>; y: MotionValue<number> };

/**
 * التكوين اللي على الشمال في الـ Hero: مطبوعات عايمة (بوستر، كروت، ستيكر، ألوان)
 * كل قطعة بتتحرك مع الماوس بعمق مختلف (parallax) وبتطفو لوحدها.
 */
export function HeroVisual({ active }: { active: boolean }) {
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const mouse: Mouse = {
    x: useSpring(rawX, { stiffness: 50, damping: 20 }),
    y: useSpring(rawY, { stiffness: 50, damping: 20 }),
  };

  useEffect(() => {
    const onMove = (event: PointerEvent) => {
      rawX.set(event.clientX / window.innerWidth - 0.5);
      rawY.set(event.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener('pointermove', onMove);
    return () => window.removeEventListener('pointermove', onMove);
  }, [rawX, rawY]);

  return (
    <div className="relative mx-auto flex h-[400px] w-full min-w-0 items-center justify-center sm:h-[500px] lg:h-[560px]">
      <div className="relative h-[520px] w-[520px] shrink-0 scale-[0.68] sm:scale-[0.88] lg:scale-100">
        <FloatingItem mouse={mouse} active={active} depth={25} delay={0.1} rotate={-6} className="inset-0 z-20 m-auto h-fit w-fit">
          <Poster />
        </FloatingItem>

        <FloatingItem mouse={mouse} active={active} depth={-45} delay={0.3} rotate={-12} duration={7} className="left-0 top-[6%] z-30">
          <BusinessCard />
        </FloatingItem>

        <FloatingItem mouse={mouse} active={active} depth={60} delay={0.45} rotate={4} duration={5} className="right-0 top-[12%] z-30">
          <MetricChip />
        </FloatingItem>

        <FloatingItem mouse={mouse} active={active} depth={-30} delay={0.55} rotate={10} duration={6.5} className="bottom-[6%] right-[4%] z-30">
          <Swatches />
        </FloatingItem>

        <FloatingItem mouse={mouse} active={active} depth={50} delay={0.65} rotate={0} duration={5.5} className="bottom-[4%] left-[6%] z-30">
          <SpinningBadge />
        </FloatingItem>

        <FloatingItem mouse={mouse} active={active} depth={-20} delay={0.8} rotate={-3} duration={8} className="bottom-[-2%] left-[34%] z-30">
          <DeliveryChip />
        </FloatingItem>
      </div>
    </div>
  );
}

interface FloatingItemProps {
  children: ReactNode;
  mouse: Mouse;
  active: boolean;
  depth: number;
  delay: number;
  rotate: number;
  duration?: number;
  className?: string;
}

function FloatingItem({ children, mouse, active, depth, delay, rotate, duration = 6, className }: FloatingItemProps) {
  const x = useTransform(mouse.x, (value) => value * depth);
  const y = useTransform(mouse.y, (value) => value * depth);

  return (
    <motion.div style={{ x, y }} className={cn('absolute', className)}>
      {/* دخول */}
      <motion.div
        initial={{ opacity: 0, scale: 0.5, rotate: rotate - 25 }}
        animate={active ? { opacity: 1, scale: 1, rotate } : undefined}
        transition={{ duration: 1.2, delay, ease }}
      >
        {/* طفو مستمر */}
        <motion.div
          animate={{ y: [0, -14, 0] }}
          transition={{ duration, repeat: Infinity, ease: 'easeInOut' }}
        >
          {children}
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

/* ---------------- القطع المطبوعة ---------------- */

function Poster() {
  return (
    <div className="relative h-[380px] w-[280px] overflow-hidden rounded-2xl bg-paper p-6 text-ink shadow-[0_50px_100px_-20px_rgba(0,0,0,0.7)]">
      <div className="absolute -left-12 -top-12 h-56 w-56 rounded-full bg-brand-magenta" />
      <div className="halftone absolute -left-12 -top-12 h-56 w-56 rounded-full text-ink/25" />
      <div className="absolute right-8 top-24 h-24 w-24 rounded-full bg-brand-cyan mix-blend-multiply" />
      <div className="absolute right-20 top-10 h-10 w-10 rounded-full bg-brand-yellow" />

      <div className="relative flex h-full flex-col justify-end">
        <span className="w-fit rounded-full bg-ink px-3 py-1 text-xs font-bold text-brand-yellow">عرض محدود</span>
        <p className="mt-3 font-display text-6xl font-black leading-[1.05]">
          خصم
          <br />
          <span dir="ltr">50%</span>
        </p>
        <div className="mt-5 flex items-center justify-between border-t border-ink/15 pt-3 text-[11px] font-semibold text-ink/60">
          <span>في كل الفروع</span>
          <span dir="ltr">01 — 31 DEC</span>
        </div>
      </div>
    </div>
  );
}

function BusinessCard() {
  return (
    <div className="relative">
      <div className="absolute inset-0 translate-x-3 translate-y-3 rounded-xl bg-brand-cyan" />
      <div className="relative h-[124px] w-[220px] overflow-hidden rounded-xl border border-paper/10 bg-ink-700 p-4 shadow-2xl">
        <Logo className="scale-90 origin-right" />
        <div className="absolute inset-x-4 bottom-4 flex items-end justify-between">
          <div>
            <p className="text-sm font-bold text-paper">أحمد سامي</p>
            <p className="text-[11px] text-paper/50">مدير إبداعي</p>
          </div>
          <span dir="ltr" className="text-[10px] text-paper/40">
            +20 100 123 4567
          </span>
        </div>
      </div>
    </div>
  );
}

function MetricChip() {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-paper/10 bg-ink-800/80 p-3 pe-5 shadow-2xl backdrop-blur-md">
      <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-cyan text-ink">
        <TrendingUp size={20} />
      </span>
      <div>
        <p dir="ltr" className="text-end font-display text-xl font-black text-paper">
          +3.2K
        </p>
        <p className="text-[11px] text-paper/55">تفاعل في أول 24 ساعة</p>
      </div>
    </div>
  );
}

function Swatches() {
  const colors = ['#1EC8F2', '#FF2E88', '#FFD43B', '#0B0B0F'];
  return (
    <div className="w-[92px] rounded-xl bg-paper p-1.5 shadow-2xl">
      {colors.map((color) => (
        <div key={color} className="mb-1 h-9 rounded-md last:mb-0" style={{ background: color }} />
      ))}
      <p dir="ltr" className="mt-1.5 text-center text-[10px] font-black tracking-widest text-ink">
        CMYK
      </p>
    </div>
  );
}

function SpinningBadge() {
  return (
    <div className="relative grid h-28 w-28 place-items-center rounded-full bg-brand-yellow text-ink shadow-2xl">
      <motion.svg
        viewBox="0 0 100 100"
        className="absolute inset-0 h-full w-full"
        animate={{ rotate: 360 }}
        transition={{ duration: 14, repeat: Infinity, ease: 'linear' }}
      >
        <defs>
          <path id="badge-circle" d="M50,50 m-36,0 a36,36 0 1,1 72,0 a36,36 0 1,1 -72,0" />
        </defs>
        <text direction="ltr" className="fill-ink font-display text-[10px] font-bold tracking-[0.2em]">
          <textPath href="#badge-circle">PRINT • BRAND • ADS • DESIGN •</textPath>
        </text>
      </motion.svg>
      <Sparkles size={26} />
    </div>
  );
}

function DeliveryChip() {
  return (
    <div className="flex items-center gap-2.5 rounded-full bg-paper py-2 pe-4 ps-2 text-ink shadow-2xl">
      <span className="grid h-8 w-8 place-items-center rounded-full bg-brand-magenta text-white">
        <Truck size={15} />
      </span>
      <span className="text-xs font-bold">طلبك اتطبع وفي الطريق</span>
    </div>
  );
}
