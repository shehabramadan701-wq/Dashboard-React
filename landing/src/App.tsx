import { Footer } from '@/components/layout/Footer';
import { Navbar } from '@/components/layout/Navbar';
import { Preloader } from '@/components/layout/Preloader';
import { ScrollProgress } from '@/components/layout/ScrollProgress';
import { WhatsAppButton } from '@/components/layout/WhatsAppButton';
import { useScrollLock } from '@/hooks/useScrollLock';
import { HomePage } from '@/pages/HomePage';
import { ProjectModal } from '@/sections/work/ProjectModal';

export default function App() {
  useScrollLock();

  return (
    <>
      <Preloader />
      <ScrollProgress />
      <Navbar />

      <main className="overflow-x-clip">
        <HomePage />
      </main>

      <Footer />
      <WhatsAppButton />
      <ProjectModal />
      <div className="grain" aria-hidden />
    </>
  );
}
