import { AnimatePresence, motion } from 'framer-motion';
import { useGetServicesQuery } from '@/api/landingApi';
import { useAppDispatch, useAppSelector } from '@/app/hooks';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Skeleton } from '@/components/ui/Skeleton';
import { Tabs } from '@/components/ui/Tabs';
import { serviceCategories } from '@/config/categories';
import { setServiceCategory } from '@/features/services/servicesSlice';
import { ServiceCard } from '@/sections/services/ServiceCard';

export function Services() {
  const dispatch = useAppDispatch();
  const category = useAppSelector((state) => state.services.category);
  const { data: services = [], isLoading } = useGetServicesQuery();

  const visibleServices = category === 'all' ? services : services.filter((s) => s.category === category);

  return (
    <section id="services" className="relative py-24 md:py-32">
      <Container>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="خدماتنا"
            title="كل اللي براندك محتاجه… في مكان واحد"
            highlight="مكان واحد"
            description="فريق إبداعي ومطبعة مجهّزة بأحدث المكن — فبتاخد الفكرة والتنفيذ من نفس الناس."
          />
          <Tabs
            options={serviceCategories}
            value={category}
            onChange={(value) => dispatch(setServiceCategory(value))}
            layoutId="services-tab"
          />
        </div>

        <motion.div layout className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {isLoading ? (
            Array.from({ length: 8 }).map((_, index) => <Skeleton key={index} className="h-72" />)
          ) : (
            <AnimatePresence mode="popLayout">
              {visibleServices.map((service, index) => (
                <ServiceCard key={service.id} service={service} index={index} />
              ))}
            </AnimatePresence>
          )}
        </motion.div>
      </Container>
    </section>
  );
}
