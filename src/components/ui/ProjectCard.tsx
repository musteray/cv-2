import { FC } from 'react';
import { Calendar, Users, Code } from 'lucide-react';
import { Project } from '@/lib/types';
import { Badge } from '@/components/ui/Badge';

interface ProjectCardProps {
  project: Project;
}

export const ProjectCard: FC<ProjectCardProps> = ({ project }) => (
  <div className="mb-6 bg-gray-50 p-6 rounded-lg border border-gray-200">
    <div className="flex justify-between items-start mb-3">
      <h3 className="text-xl font-bold text-gray-900">{project.name}</h3>
    </div>
    
    <div className="flex flex-wrap gap-4 mb-3 text-sm text-gray-600">
      <span className="flex items-center">
        <Calendar className="w-4 h-4 mr-1" />
        {project.period}
      </span>
      <span className="flex items-center">
        <Users className="w-4 h-4 mr-1" />
        {project.team}
      </span>
      <span className="flex items-center">
        <Code className="w-4 h-4 mr-1" />
        {project.role}
      </span>
    </div>

    <div className="mb-3">
      <span className="text-sm font-semibold text-gray-700">Tech:</span>
      <div className="flex flex-wrap gap-2 mt-2">
        {project.tech.map((tech, i) => (
          <Badge key={i}>{tech}</Badge>
        ))}
      </div>
    </div>

    <p className="text-gray-700 mb-3">{project.description}</p>
    
    <a href={project.link} className="text-blue-600 hover:underline text-sm mb-4 inline-block">
      {project.link} →
    </a>

    <div className="space-y-3">
      <div>
        <h4 className="font-semibold text-gray-900 mb-2">Frontend:</h4>
        <ul className="space-y-1 text-sm text-gray-700">
          {project.frontend.map((item, i) => (
            <li key={i} className="flex items-start">
              <span className="mr-2">•</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <h4 className="font-semibold text-gray-900 mb-2">Backend:</h4>
        <ul className="space-y-1 text-sm text-gray-700">
          {project.backend.map((item, i) => (
            <li key={i} className="flex items-start">
              <span className="mr-2">•</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  </div>
);