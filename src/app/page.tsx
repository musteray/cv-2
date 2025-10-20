'use client';

import React from 'react';
import { Container } from '@/components/layout/Container';
import { Header } from '@/components/sections/Header';
import { SummarySection } from '@/components/sections/Summary';
import { ExperienceSection } from '@/components/sections/Experience';
import { ProjectsSection } from '@/components/sections/Projects';
import { SkillsSection } from '@/components/sections/Skills';
import { Footer } from '@/components/sections/Footer';
import { contactData } from '@/lib/data/contact';
import { summaryData } from '@/lib/data/summary';
import { experienceData } from '@/lib/data/experience';
import { projectsData } from '@/lib/data/projects';
import { skillsData } from '@/lib/data/skills';

export default function Portfolio() {
  return (
    <div className="min-h-screen bg-white">
      {/* Print styles */}
      <style jsx global>{`
        @media print {
          body { print-color-adjust: exact; -webkit-print-color-adjust: exact; }
          .no-print { display: none !important; }
          .page-break { page-break-before: always; }
        }
      `}</style>

      <Container>
        <Header contact={contactData} />
        <SummarySection summary={summaryData} />
        <ExperienceSection experiences={experienceData} />
        <ProjectsSection projects={projectsData} />
        <SkillsSection skills={skillsData} />
        <Footer />
      </Container>
    </div>
  );
}