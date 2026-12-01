import { motion } from 'framer-motion';
import { Heart, TrendingUp, Truck } from 'lucide-react';
import type { ReactNode } from 'react';
import { LogoMark, Wordmark } from '@/components/ui/Logo';
import { site } from '@/config/site';
import { ease } from '@/lib/motion';
import { cn } from '@/lib/utils';

/**
 * التكوين اللي جنب العنوان: مطبوعات بهوية ميركادو.
 * كل قطعة بتدخل بحركة لوحدها وبعدين بتطفو بهدوء شديد — مفيش حركة مع الماوس.
 */
export function HeroVisual({ active }: { active: boolean }) {
  return (
    <div className="relative mx-auto flex h-[400px] w-full min-w-0 items-center justify-center sm:h-[500px] lg:h-[560px]">
      <div className="relative h-[520px] w-[520px] shrink-0 scale-[0.68] sm:scale-[0.88] lg:scale-100">
        <Item active={active} delay={0.1} rotate={-5} className="inset-0 z-20 m-auto h-fit w-fit">
          <Poster />
        </Item>
        <Item active={active} delay={0.3} rotate={-10} className="left-0 top-[6%] z-30">
          <BusinessCard />
        </Item>
        <Item active={active} delay={0.45} rotate={4} className="right-0 top-[12%] z-30">
          <MetricChip />
        </Item>
        <Item active={active} delay={0.55} rotate={8} className="bottom-[6%] right-[4%] z-30">
          <Swatches />
        </Item>
        <Item active={active} delay={0.65} rotate={-8} className="bottom-[8%] left-[4%] z-30">
          <LikesSticker />
        </Item>
        <Item active={active} delay={0.8} rotate={-3} className="bottom-[-2%] left-[34%] z-30">
          <DeliveryChip />
        </Item>
      </div>
    </div>
  );
}

function Item({
  children,
  active,
  delay,
  rotate,
  className,
}: {
  children: ReactNode;
  active: boolean;
  delay: number;
  rotate: number;
  className?: string;
}) {
  return (
    <motion.div
      className={cn('absolute', className)}
      initial={{ opacity: 0, y: 60, scale: 0.85, rotate: rotate - 12 }}
      animate={active ? { opacity: 1, y: 0, scale: 1, rotate } : undefined}
      transition={{ duration: 1.1, delay, ease }}
    >
      {/* طفو هادي جداً */}
      <motion.div
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: delay * 4 }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

/* ---------------- القطع ---------------- */

function Poster() {
  return (
    <div className="relative h-[380px] w-[280px] overflow-hidden rounded-2xl bg-paper p-6 text-ink shadow-[0_50px_100px_-20px_rgba(0,0,0,0.7)]">
      <div className="absolute -left-12 -top-12 h-56 w-56 rounded-full bg-brand-pink" />
      <div className="halftone absolute -left-12 -top-12 h-56 w-56 rounded-full text-white/25" />
      <div className="absolute right-8 top-24 h-24 w-24 rounded-full bg-brand-teal mix-blend-multiply" />

      <div className="relative flex h-full flex-col justify-end">
        <span className="w-fit rounded-full bg-ink px-3 py-1 text-xs font-bold text-white">عرض محدود</span>
        <p className="mt-3 font-display text-6xl font-black leading-[1.05]">
          خصم
          <br />
          <span dir="ltr" className="text-brand-pink">
            50%
          </span>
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
      <div className="absolute inset-0 translate-x-3 translate-y-3 rounded-xl bg-brand-teal" />
      <div className="relative h-[128px] w-[226px] overflow-hidden rounded-xl bg-paper p-4 text-ink shadow-2xl">
        <div className="halftone absolute inset-0 text-ink/[0.06]" />
        <div className="relative flex items-center gap-2" dir="ltr">
          <LogoMark className="w-8" />
          <Wordmark className="w-24 text-ink" />
        </div>
        <div className="absolute inset-x-4 bottom-4 flex items-end justify-between" dir="ltr">
          <span className="text-[10px] font-semibold text-ink/70">{site.phone}</span>
          <span className="text-[10px] text-ink/50">{site.website.replace('www.', '')}</span>
        </div>
      </div>
    </div>
  );
}

function MetricChip() {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-paper/10 bg-ink-800/90 p-3 pe-5 shadow-2xl backdrop-blur-md">
      <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-teal text-white">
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
  const colors = ['#E2268F', '#22B5AF', '#8B8E98', '#1B1C21'];
  return (
    <div className="w-[92px] rounded-xl bg-paper p-1.5 shadow-2xl">
      {colors.map((color) => (
        <div key={color} className="mb-1 h-9 rounded-md last:mb-0" style={{ background: color }} />
      ))}
      <p dir="ltr" className="mt-1.5 text-center text-[9px] font-black tracking-widest text-ink">
        MERCADO
      </p>
    </div>
  );
}

function LikesSticker() {
  return (
    <div className="flex items-center gap-2 rounded-2xl bg-brand-pink px-4 py-3 text-white shadow-2xl shadow-brand-pink/30">
      <Heart size={20} className="fill-current" />
      <div>
        <p dir="ltr" className="text-end font-display text-lg font-black leading-none">
          12K
        </p>
        <p className="text-[10px] text-white/80">إعجاب على البوست</p>
      </div>
    </div>
  );
}

function DeliveryChip() {
  return (
    <div className="flex items-center gap-2.5 rounded-full bg-paper py-2 pe-4 ps-2 text-ink shadow-2xl">
      <span className="grid h-8 w-8 place-items-center rounded-full bg-brand-teal text-white">
        <Truck size={15} />
      </span>
      <span className="text-xs font-bold">طلبك اتطبع وفي الطريق</span>
    </div>
  );
}
