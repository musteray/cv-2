import { FC } from 'react';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { Summary } from '@/lib/types';

interface SummaryProps {
  summary: Summary;
}

export const SummarySection: FC<SummaryProps> = ({ summary }) => (
  <section className="mb-8">
    <SectionTitle>Professional Summary</SectionTitle>
    <div className="space-y-3 text-gray-700">
      <p className="flex items-start">
        <span className="font-semibold mr-2">→</span>
        <span>{summary.experience}</span>
      </p>
      {summary.items.map((item, idx) => (
        <p key={idx} className="flex items-start">
          {item.label && <span className="font-semibold mr-2">→</span>}
          <span className="font-semibold">{item.label}</span>
          <span>{item.content}</span>
        </p>
      ))}
    </div>
  </section>
);