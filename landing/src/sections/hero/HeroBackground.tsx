/** خلفية الـ Hero: نقط زي كارت ميركادو + إضاءة بينك وتيل ثابتة (من غير حركة مستمرة) */
export function HeroBackground() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      <div className="halftone absolute inset-0 text-paper/[0.08] [mask-image:radial-gradient(ellipse_60%_55%_at_50%_40%,black,transparent)]" />
      <div className="absolute -top-40 right-[-10%] h-[36rem] w-[36rem] rounded-full bg-brand-pink/20 blur-[130px]" />
      <div className="absolute left-[-15%] top-1/3 h-[32rem] w-[32rem] rounded-full bg-brand-teal/15 blur-[130px]" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink to-transparent" />
    </div>
  );
}
