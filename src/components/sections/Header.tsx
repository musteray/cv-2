import { FC } from 'react';
import { Globe, Mail, Github, Linkedin, MapPin } from 'lucide-react';
import { ContactInfo } from '@/lib/types';

interface HeaderProps {
  contact: ContactInfo;
}

export const Header: FC<HeaderProps> = ({ contact }) => (
  <header className="mb-8">
    <div className="flex items-start justify-between mb-4">
      <div>
        <h1 className="text-4xl font-bold text-gray-900 mb-2">{contact.name}</h1>
        <p className="text-xl text-blue-600 mb-3">{contact.title}</p>
        <div className="flex items-center text-gray-600 text-sm">
          <MapPin className="w-4 h-4 mr-1" />
          <span>{contact.location}</span>
        </div>
      </div>
    </div>
    
    <div className="flex flex-wrap gap-4 text-sm text-gray-600">
      <a href={`mailto:${contact.email}`} className="flex items-center hover:text-blue-600 transition-colors">
        <Mail className="w-4 h-4 mr-1" />
        {contact.email}
      </a>
      <a href={`https://${contact.github}`} className="flex items-center hover:text-blue-600 transition-colors">
        <Github className="w-4 h-4 mr-1" />
        {contact.github}
      </a>
      <a href={`https://${contact.linkedin}`} className="flex items-center hover:text-blue-600 transition-colors">
        <Linkedin className="w-4 h-4 mr-1" />
        {contact.linkedin}
      </a>
      <a href={`https://${contact.website}`} className="flex items-center hover:text-blue-600 transition-colors">
        <Globe className="w-4 h-4 mr-1" />
        {contact.website}
      </a>
    </div>
  </header>
);