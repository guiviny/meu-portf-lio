export interface Skill {
  name: string;
  abbreviation: string;
  category: 'Front-end' | 'Back-end' | 'Ferramentas';
}

export interface Project {
  title: string;
  description: string;
  image: string;
  tags: string[];
  github: string;
  demo: string;
  featured?: boolean;
}

export interface SocialLink {
  label: string;
  href: string;
  value: string;
}
