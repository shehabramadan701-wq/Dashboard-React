import { useEffect } from 'react';
import { useAppSelector } from '@/app/hooks';
import { initSmoothScroll, setScrollLock } from '@/lib/scroll';

/** بيشغّل Lenis، وبيقفل الـ scroll أوتوماتيك لما يكون فيه Preloader أو منيو أو Modal مفتوح */
export function useSmoothScroll() {
  const introDone = useAppSelector((state) => state.ui.introDone);
  const menuOpen = useAppSelector((state) => state.ui.menuOpen);
  const projectOpen = useAppSelector((state) => state.portfolio.selectedId !== null);

  const shouldLock = !introDone || menuOpen || projectOpen;

  useEffect(() => initSmoothScroll(), []);

  useEffect(() => {
    setScrollLock(shouldLock);
  }, [shouldLock]);
}
