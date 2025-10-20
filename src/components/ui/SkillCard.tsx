import { FC } from 'react';

interface SkillCardProps {
  title: string;
  skills: { [key: string]: string[] };
  className?: string;
}

export const SkillCard: FC<SkillCardProps> = ({ title, skills, className }) => (
  <div className={className}>
    <h3 className="text-lg font-bold text-gray-900 mb-3">{title}</h3>
    <div className="space-y-2 text-sm">
      {Object.entries(skills).map(([key, values]) => (
        <p key={key} className="text-gray-600">
          <span className="font-semibold text-blue-600 capitalize">
            {key.replace(/([A-Z])/g, ' $1').trim()}:
          </span>{' '}
          {values.join(', ')}
        </p>
      ))}
    </div>
  </div>
);