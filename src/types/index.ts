export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: 'Machine Learning' | 'Software Engineering' | 'Data Science';
  tags: string[];
  description: string;
  problemStatement: string;
  solution: string;
  architectureDetails: string[];
  metrics?: { label: string; value: string; detail?: string }[];
  keyFeatures: string[];
  technologies: string[];
  githubUrl: string;
  liveDemoUrl?: string;
  interactiveDemoId?: 'house-price' | 'recommender' | 'expense';
  accentColor: string;
}

export interface Education {
  institution: string;
  degree: string;
  field?: string;
  period: string;
  grade: string;
  highlight?: string;
  location: string;
  details?: string[];
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  date: string;
  category: 'GenAI & LLMs' | 'Machine Learning' | 'Data Analysis' | 'Leadership & Professional';
  verificationBadge: string;
  description: string;
  skillsGained: string[];
}

export interface SkillCategory {
  category: string;
  description: string;
  skills: {
    name: string;
    level: 'Core' | 'Advanced' | 'Practitioner';
    iconName?: string;
    focus: string;
  }[];
}

export interface TerminalCommandOutput {
  command: string;
  output: string | string[];
  type?: 'standard' | 'success' | 'warning' | 'info';
}
