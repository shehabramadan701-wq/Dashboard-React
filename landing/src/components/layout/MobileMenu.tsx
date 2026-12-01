import { AnimatePresence, motion } from 'framer-motion';
import { useAppDispatch, useAppSelector } from '@/app/hooks';
import { Icon } from '@/components/ui/Icon';
import { site } from '@/config/site';
import { closeMenu } from '@/features/ui/uiSlice';
import { ease, easeInOut } from '@/lib/motion';
import { scrollToSection } from '@/lib/scroll';

/** منيو الموبايل: دايرة صفرا بتكبر وتغطي الشاشة، واللينكات بتطلع ورا بعض */
export function MobileMenu() {
  const dispatch = useAppDispatch();
  const menuOpen = useAppSelector((state) => state.ui.menuOpen);

  const goTo = (id: string) => {
    dispatch(closeMenu());
    scrollToSection(id);
  };

  return (
    <AnimatePresence>
      {menuOpen && (
        <motion.div
          className="fixed inset-0 z-40 flex flex-col justify-between bg-brand-yellow px-6 pb-10 pt-32 text-ink lg:hidden"
          initial={{ clipPath: 'circle(0% at 3.5rem 2.75rem)' }}
          animate={{ clipPath: 'circle(150% at 3.5rem 2.75rem)' }}
          exit={{ clipPath: 'circle(0% at 3.5rem 2.75rem)' }}
          transition={{ duration: 0.8, ease: easeInOut }}
        >
          <ul className="space-y-2">
            {[...site.nav, { id: 'contact', label: 'تواصل معانا' }].map((item, index) => (
              <li key={item.id} className="overflow-hidden">
                <motion.button
                  onClick={() => goTo(item.id)}
                  className="flex w-full items-baseline gap-4 py-1 font-display text-4xl font-black sm:text-5xl"
                  initial={{ y: '110%' }}
                  animate={{ y: 0 }}
                  exit={{ y: '110%' }}
                  transition={{ duration: 0.7, delay: 0.25 + index * 0.06, ease }}
                >
                  <span dir="ltr" className="text-sm font-bold text-ink/40">
                    0{index + 1}
                  </span>
                  {item.label}
                </motion.button>
              </li>
            ))}
          </ul>

          <motion.div
            className="flex flex-col gap-5 min-[400px]:flex-row min-[400px]:items-end min-[400px]:justify-between"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ delay: 0.6, duration: 0.6, ease }}
          >
            <div>
              <p className="text-sm text-ink/60">كلّمنا</p>
              <a href={`tel:${site.phone}`} dir="ltr" className="whitespace-nowrap font-display text-lg font-bold">
                {site.phone}
              </a>
            </div>
            <div className="flex gap-2">
              {site.socials.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  aria-label={social.name}
                  className="grid h-11 w-11 place-items-center rounded-full bg-ink text-brand-yellow"
                >
                  <Icon name={social.icon} size={18} />
                </a>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
