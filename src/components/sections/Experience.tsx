import { FC } from 'react';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { ExperienceCard } from '@/components/ui/ExperienceCard';
import { Experience } from '@/lib/types';

interface ExperienceProps {
  experiences: Experience[];
}

export const ExperienceSection: FC<ExperienceProps> = ({ experiences }) => (
  <section className="mb-8">
    <SectionTitle>Work Experience</SectionTitle>
    <div className="space-y-6">
      {experiences.map((experience, idx) => (
        <ExperienceCard key={idx} experience={experience} />
      ))}
    </div>
  </section>
);