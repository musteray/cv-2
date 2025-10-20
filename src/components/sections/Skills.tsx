import { FC } from 'react';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { SkillCard } from '@/components/ui/SkillCard';
import { Skills } from '@/lib/types';

interface SkillsProps {
  skills: Skills;
}

export const SkillsSection: FC<SkillsProps> = ({ skills }) => (
  <section className="mb-8">
    <SectionTitle>Technical Skills</SectionTitle>
    
    {/* First Row */}
    <div className="grid md:grid-cols-6 gap-6 mb-6">
      <SkillCard className="col-span-3" title="Frontend Development" skills={skills.frontend} />
      <SkillCard className="col-span-3" title="Backend Development" skills={skills.backend} />
    </div>

    {/* Second Row */}
    <div className="grid md:grid-cols-6 gap-6 mb-6">
      <SkillCard className="col-span-3" title="Database & Caching" skills={skills.database} />
      <SkillCard className="col-span-3" title="DevOps & Cloud" skills={skills.devops} />
    </div>

    {/* Third Row */}
    <div className="grid md:grid-cols-6 gap-6">
      <SkillCard className="col-span-3" title="Tools & Methodologies" skills={skills.tools} />
    </div>
  </section>
);