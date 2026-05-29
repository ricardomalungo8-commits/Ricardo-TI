export interface JobExperience {
  role: string;
  company: string;
  location: string;
  period: string; // e.g. "2022 - Present"
  description: string; // Bullet points or text
}

export interface Education {
  degree: string;
  school: string;
  location: string;
  period: string;
}

export interface Language {
  name: string;
  level: string; // e.g. "Fluente", "Intermediário"
}

export interface ProfessionalCV {
  id: string;
  title: string; // internal metadata name
  fullName: string;
  headline: string;
  email: string;
  phone: string;
  location: string;
  linkedin?: string;
  website?: string;
  summary: string;
  targetVacancy?: string; // Target vacancy definition for AI optimization
  experience: JobExperience[];
  education: Education[];
  skills: string[];
  languages: Language[];
  certifications: string[];
  templateStyle: "modern" | "classic" | "minimal";
  colorTheme: "slate" | "indigo" | "emerald" | "amber" | "rose";
  createdAt: string;
}

export interface AIPersonalizationResponse {
  fullName: string;
  headline: string;
  summary: string;
  skills: string[];
  experience: {
    role: string;
    company: string;
    location: string;
    period: string;
    description: string;
  }[];
  education: {
    degree: string;
    school: string;
    location: string;
    period: string;
  }[];
  certifications: string[];
  optimizationNotes: string; // explaining what was customized for the vacancy
}
