import { FC } from 'react';
import { Experience } from '@/lib/types';

interface ExperienceCardProps {
  experience: Experience;
}

export const ExperienceCard: FC<ExperienceCardProps> = ({ experience }) => (
  <div className="relative pl-6 border-l-2 border-gray-300">
    <div className="absolute -left-2 top-0 w-4 h-4 bg-blue-600 rounded-full"></div>
    <div className="flex justify-between items-start mb-2">
      <div>
        <h3 className="text-lg font-bold text-gray-900">{experience.title}</h3>
        <p className="text-gray-700">{experience.company}</p>
      </div>
      <span className="text-sm text-blue-600 font-semibold">{experience.period}</span>
    </div>
    <ul className="space-y-1 text-sm text-gray-700">
      {experience.responsibilities.map((resp, i) => (
        <li key={i} className="flex items-start">
          <span className="mr-2">•</span>
          <span>{resp}</span>
        </li>
      ))}
    </ul>
  </div>
);