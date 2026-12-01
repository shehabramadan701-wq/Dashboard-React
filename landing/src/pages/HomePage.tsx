import { getPageLayout } from '@/config/layout';
import { About } from '@/sections/about/About';
import { Clients } from '@/sections/clients/Clients';
import { Contact } from '@/sections/contact/Contact';
import { Faq } from '@/sections/faq/Faq';
import { Hero } from '@/sections/hero/Hero';
import { Pricing } from '@/sections/pricing/Pricing';
import { Process } from '@/sections/process/Process';
import { Ribbons } from '@/sections/ribbons/Ribbons';
import { Services } from '@/sections/services/Services';
import { Showreel } from '@/sections/showreel/Showreel';
import { Testimonials } from '@/sections/testimonials/Testimonials';
import { Work } from '@/sections/work/Work';

const layout = getPageLayout();

/** ترتيب أقسام الصفحة — عايز تشيل أو تبدّل سكشن؟ من هنا */
export function HomePage() {
  return (
    <>
      {layout === 'video-first' ? (
        <>
          <Showreel placement="top" />
          <Ribbons />
          <Hero />
        </>
      ) : (
        <>
          <Hero />
          <Ribbons />
          <Showreel />
        </>
      )}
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
