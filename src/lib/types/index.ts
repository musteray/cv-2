export interface ContactInfo {
  name: string;
  title: string;
  location: string;
  email: string;
  github: string;
  linkedin: string;
  website: string;
}

export interface SummaryItem {
  label?: string;
  content: string;
}

export interface Summary {
  experience: string;
  items: SummaryItem[];
}

export interface Experience {
  title: string;
  company: string;
  period: string;
  responsibilities: string[];
}

export interface Project {
  name: string;
  period: string;
  team: string;
  role: string;
  tech: string[];
  description: string;
  link: string;
  frontend: string[];
  backend: string[];
}

export interface SkillCategory {
  [key: string]: string[];
}

export interface Skills {
  frontend: SkillCategory;
  backend: SkillCategory;
  database: SkillCategory;
  devops: SkillCategory;
  tools: SkillCategory;
}