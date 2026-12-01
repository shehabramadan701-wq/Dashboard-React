import { motion } from 'framer-motion';
import { ArrowUpLeft } from 'lucide-react';
import { forwardRef } from 'react';
import { ease } from '@/lib/motion';
import { ProjectCover } from '@/sections/work/ProjectCover';
import type { Project } from '@/types';

interface ProjectCardProps {
  project: Project;
  index: number;
  onOpen: () => void;
}

export const ProjectCard = forwardRef<HTMLElement, ProjectCardProps>(function ProjectCard(
  { project, index, onOpen },
  ref,
) {
  return (
    <motion.article
      ref={ref}
      layout
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.25 } }}
      transition={{ duration: 0.8, delay: (index % 3) * 0.1, ease, layout: { duration: 0.6, ease } }}
      className="group"
    >
      <button onClick={onOpen} data-cursor="شوف" className="block w-full text-start">
        {/* layoutId بيخلّي الغلاف "يكبر" ويتنقل للـ Modal */}
        <motion.div layoutId={`cover-${project.id}`} className="overflow-hidden" style={{ borderRadius: 28 }}>
          <ProjectCover project={project} />
        </motion.div>

        <div className="mt-5 flex items-start justify-between gap-4 px-1">
          <div>
            <h3 className="text-xl font-bold">{project.title}</h3>
            <p className="mt-1 text-sm text-ink/55">{project.summary}</p>
          </div>
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-ink/15 transition-all duration-500 group-hover:rotate-45 group-hover:border-ink group-hover:bg-ink group-hover:text-paper">
            <ArrowUpLeft size={18} />
          </span>
        </div>
      </button>
    </motion.article>
  );
});
