export type Language = 'it' | 'en';

export type SectionId = 'home' | 'homelab' | 'projects' | 'about';

export type ProjectCategory = 'all' | 'infrastructure' | 'development' | 'cybersecurity';

export type StackDomain = 'systems' | 'infra' | 'web' | 'security';

export interface LocalizedText {
  it: string;
  en: string;
}

export interface ProofMetric {
  id: string;
  value: string;
  label: LocalizedText;
  context: LocalizedText;
}

export interface HomeLabNode {
  id: string;
  order: string;
  label: LocalizedText;
  shortRole: LocalizedText;
  layer: LocalizedText;
  protocol: string;
  summary: LocalizedText;
  securityNote: LocalizedText;
  highlights: {
    it: string[];
    en: string[];
  };
  technologies: string[];
  relatedProjectId: string;
}

export interface TechStackItem {
  id: string;
  name: string;
  domain: StackDomain;
  usage: LocalizedText;
  relatedNodes: string[];
  projectCategory: Exclude<ProjectCategory, 'all'>;
  relatedProjectId: string;
}

export interface ProjectCaseStudy {
  id: string;
  category: Exclude<ProjectCategory, 'all'>;
  year: string;
  featured?: boolean;
  image?: string;
  imageAlt?: LocalizedText;
  title: LocalizedText;
  subtitle: LocalizedText;
  summary: LocalizedText;
  context: LocalizedText;
  decisions: {
    it: string[];
    en: string[];
  };
  outcomes: {
    it: string[];
    en: string[];
  };
  stack: string[];
  snippetTitle: LocalizedText;
  snippetLanguage: string;
  snippet: string;
  relatedNodeId?: string;
}

export interface TimelineEntry {
  id: string;
  period: string;
  title: LocalizedText;
  organization: string;
  detail: LocalizedText;
}
