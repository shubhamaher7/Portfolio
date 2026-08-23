/**
 * Core data models and interfaces for the portfolio website.
 */

export interface NavItem {
  readonly label: string;
  readonly path: string;
  readonly fragment?: string;
}

export interface SocialLink {
  readonly label: string;
  readonly url: string;
  readonly icon: string;
  readonly ariaLabel: string;
}

export interface SiteConfig {
  readonly name: string;
  readonly title: string;
  readonly role: string;
  readonly tagline: string;
  readonly description: string;
  readonly email: string;
  readonly phone?: string;
  readonly location?: string;
  readonly resumePath: string;
  readonly contactEndpoint?: string;
  readonly socialLinks: readonly SocialLink[];
  readonly navItems: readonly NavItem[];
  readonly technologies: readonly string[];
}

export interface Experience {
  readonly id: string;
  readonly company: string;
  readonly role: string;
  readonly duration: string;
  readonly startDate: string;
  readonly endDate: string;
  readonly location: string;
  readonly description: string;
  readonly responsibilities: readonly string[];
  readonly technologies: readonly string[];
  readonly achievements?: readonly string[];
  readonly keyMetrics?: readonly { label: string; value: string }[];
}

export interface Project {
  readonly id: string;
  readonly slug: string;
  readonly name: string;
  readonly role: string;
  readonly timeline: string;
  readonly shortDescription: string;
  readonly problem: string;
  readonly solution: string;
  readonly overview: string;
  readonly responsibilities: readonly string[];
  readonly technologies: readonly string[];
  readonly architectureHighlights: readonly string[];
  readonly challenges?: readonly string[];
  readonly impact?: readonly string[];
  readonly githubUrl?: string;
  readonly liveUrl?: string;
  readonly featured: boolean;
}

export interface SkillItem {
  readonly name: string;
  readonly icon: string;
  readonly category?: string;
  readonly level?: string;
  readonly description?: string;
}

export interface SkillCategory {
  readonly name: string;
  readonly icon: string;
  readonly skills?: readonly string[];
  readonly items?: readonly SkillItem[];
}

export interface QuickFact {
  readonly label: string;
  readonly value: string;
  readonly icon: string;
}

export interface Education {
  readonly degree: string;
  readonly institution: string;
  readonly year: string;
  readonly grade?: string;
  readonly stream?: string;
  readonly description?: string;
}

export interface Certification {
  readonly name: string;
  readonly issuer: string;
  readonly icon?: string;
}

export interface SpokenLanguage {
  readonly name: string;
  readonly level: string;
  readonly icon?: string;
}

export interface PhilosophyItem {
  readonly title: string;
  readonly description: string;
  readonly icon: string;
}

export type Theme = 'dark' | 'light' | 'system';

export interface PageMeta {
  readonly title: string;
  readonly description: string;
}
