export interface Experience {
  id: string;
  role: string;
  company: string;
  duration: string;
  description: string[];
  tech: string[];
  type?: 'founder' | 'employee';
}

export interface Project {
  id: string;
  title: string;
  techStack: string;
  points: string[];
  link?: string;
  github?: string;
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  year: string;
  location: string;
}

export interface SkillCategory {
  category: string;
  skills: string;
}