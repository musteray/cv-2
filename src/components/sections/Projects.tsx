import { FC } from 'react';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { ProjectCard } from '@/components/ui/ProjectCard';
import { Project } from '@/lib/types';

interface ProjectsProps {
  projects: Project[];
}

export const ProjectsSection: FC<ProjectsProps> = ({ projects }) => (
  <section className="mb-8 page-break">
    <SectionTitle>Key Projects</SectionTitle>
    {projects.map((project, idx) => (
      <ProjectCard key={idx} project={project} />
    ))}
  </section>
);