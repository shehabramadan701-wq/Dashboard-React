import { AnimatePresence, motion } from 'framer-motion';
import { useGetProjectsQuery } from '@/api/landingApi';
import { useAppDispatch, useAppSelector } from '@/app/hooks';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Skeleton } from '@/components/ui/Skeleton';
import { Tabs } from '@/components/ui/Tabs';
import { projectCategories } from '@/config/categories';
import { openProject, setProjectCategory } from '@/features/portfolio/portfolioSlice';
import { ProjectCard } from '@/sections/work/ProjectCard';

export function Work() {
  const dispatch = useAppDispatch();
  const category = useAppSelector((state) => state.portfolio.category);
  const { data: projects = [], isLoading } = useGetProjectsQuery();

  const visibleProjects = category === 'all' ? projects : projects.filter((p) => p.category === category);

  return (
    <section id="work" className="relative mx-2 rounded-[2rem] bg-paper py-24 text-ink md:mx-4 md:rounded-[3rem] md:py-32">
      <Container>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            tone="light"
            eyebrow="أعمالنا"
            title="شغل بنفتخر بيه"
            highlight="بنفتخر"
            description="عيّنة من مشاريع عملناها لعملاء في مجالات مختلفة. دوس على أي مشروع وشوف التفاصيل."
          />
          <Tabs
            tone="light"
            options={projectCategories}
            value={category}
            onChange={(value) => dispatch(setProjectCategory(value))}
            layoutId="work-tab"
          />
        </div>

        <motion.div layout className="mt-14 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {isLoading ? (
            Array.from({ length: 6 }).map((_, index) => <Skeleton key={index} className="aspect-[4/5] bg-ink/5" />)
          ) : (
            <AnimatePresence mode="popLayout">
              {visibleProjects.map((project, index) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  index={index}
                  onOpen={() => dispatch(openProject(project.id))}
                />
              ))}
            </AnimatePresence>
          )}
        </motion.div>
      </Container>
    </section>
  );
}
