export interface Project {
  id: string;
  name: string;
  description: string;
  detailedDescription: string;
  language: string;
  stars: number;
  forks: number;
  updated: string;
  topics: string[];
  githubUrl: string;
  /** True when the GitHub repo is private — UI should badge it instead of linking out. */
  isPrivate?: boolean;
  liveUrl?: string;
  demoUrl?: string;
  documentationUrl?: string;
  color: string;
  category: string;
  /** Highlighted at the top of the projects section. */
  featured?: boolean;
  status: 'completed' | 'in-progress' | 'planning';
  images: ProjectImage[];
  techStack: Technology[];
  challenges: string[];
  learnings: string[];
  features: string[];
  timeline: string;
}

export interface ProjectImage {
  id: string;
  url: string;
  alt: string;
  caption?: string;
  type: 'screenshot' | 'diagram' | 'mockup';
}

export interface Technology {
  name: string;
  icon: string;
  color: string;
  category: 'frontend' | 'backend' | 'database' | 'tool' | 'cloud';
}

export interface ProjectStats {
  totalProjects: number;
  completedProjects: number;
  technologiesUsed: number;
  totalStars: number;
}