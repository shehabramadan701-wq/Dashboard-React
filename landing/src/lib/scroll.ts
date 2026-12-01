import Lenis from 'lenis';

/**
 * Smooth scroll بـ Lenis.
 * أي مكان محتاج يعمل scroll لسكشن يستخدم scrollToSection('id').
 */
let lenis: Lenis | null = null;
let locked = false;

export function initSmoothScroll() {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) return () => {};

  lenis = new Lenis({ duration: 1.2, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
  if (locked) lenis.stop();

  let frame = 0;
  const raf = (time: number) => {
    lenis?.raf(time);
    frame = requestAnimationFrame(raf);
  };
  frame = requestAnimationFrame(raf);

  return () => {
    cancelAnimationFrame(frame);
    lenis?.destroy();
    lenis = null;
  };
}

export function scrollToSection(id: string) {
  const target = id === 'top' ? 0 : document.getElementById(id);
  if (target === null) return;

  if (lenis) {
    lenis.scrollTo(target, { force: true, duration: 1.6 });
  } else if (target === 0) {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  } else {
    target.scrollIntoView({ behavior: 'smooth' });
  }
}

/** بيقفل الـ scroll (وقت الـ Preloader / المنيو / الـ Modal) */
export function setScrollLock(value: boolean) {
  locked = value;
  document.documentElement.classList.toggle('scroll-locked', value);
  if (value) lenis?.stop();
  else lenis?.start();
}
