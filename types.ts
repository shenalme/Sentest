
export interface Education {
  degree: string;
  institution: string;
  location: string;
  period: string;
  description?: string;
}

export interface Experience {
  role: string;
  organization: string;
  location: string;
  period: string;
  highlights: string[];
}

export interface Publication {
  title: string;
  authors: string;
  venue: string;
  year: string;
  link?: string;
  type: 'Journal' | 'Conference' | 'Workshop' | 'Preprint';
}

export interface Project {
  name: string;
  description: string;
  tech: string[];
  link?: string;
}

export interface CVData {
  personalInfo: {
    name: string;
    title: string;
    bio: string;
    email: string;
    location: string;
    links: {
      github?: string;
      linkedin?: string;
      scholar?: string;
      twitter?: string;
    };
  };
  researchInterests: string[];
  education: Education[];
  experience: Experience[];
  publications: Publication[];
  projects: Project[];
  skills: {
    category: string;
    items: string[];
  }[];
}

export interface Message {
  role: 'user' | 'model';
  text: string;
}
