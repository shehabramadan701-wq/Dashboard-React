import { About } from '@/sections/about/About';
import { Clients } from '@/sections/clients/Clients';
import { Contact } from '@/sections/contact/Contact';
import { Faq } from '@/sections/faq/Faq';
import { Hero } from '@/sections/hero/Hero';
import { Pricing } from '@/sections/pricing/Pricing';
import { Process } from '@/sections/process/Process';
import { Ribbons } from '@/sections/ribbons/Ribbons';
import { Services } from '@/sections/services/Services';
import { Testimonials } from '@/sections/testimonials/Testimonials';
import { Work } from '@/sections/work/Work';

/** ترتيب أقسام الصفحة — عايز تشيل أو تبدّل سكشن؟ من هنا */
export function HomePage() {
  return (
    <>
      <Hero />
      <Ribbons />
      <About />
      <Services />
      <Work />
      <Process />
      <Pricing />
      <Testimonials />
      <Clients />
      <Faq />
      <Contact />
    </>
  );
}
