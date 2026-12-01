import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { useState } from 'react';
import { site } from '@/config/site';

/** زرار واتساب عايم — بيظهر بعد ما تعدّي الـ Hero */
export function WhatsAppButton() {
  const { scrollY } = useScroll();
  const [visible, setVisible] = useState(false);

  useMotionValueEvent(scrollY, 'change', (value) => setVisible(value > 700));

  const message = encodeURIComponent(`أهلاً ${site.name}، محتاج عرض سعر 👋`);

  return (
    <AnimatePresence>
      {visible && (
        <motion.a
          href={`https://wa.me/${site.whatsapp}?text=${message}`}
          target="_blank"
          rel="noreferrer"
          aria-label="كلّمنا على واتساب"
          className="fixed bottom-5 left-5 z-40 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-xl shadow-black/40"
          initial={{ scale: 0, rotate: -90 }}
          animate={{ scale: 1, rotate: 0 }}
          exit={{ scale: 0, rotate: 90 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
        >
          <span className="absolute inset-0 animate-ping rounded-full bg-[#25D366] opacity-30" />
          <MessageCircle className="relative" size={26} />
        </motion.a>
      )}
    </AnimatePresence>
  );
}
