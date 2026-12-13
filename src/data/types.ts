export interface NavItem {
  id: string;
  label: string;
}

export interface HeroChip {
  label: string;
  top: string;
  left: string;
  animation: string;
  parallaxFactor: number;
}

export interface StatItem {
  value: number;
  decimals: number;
  suffix: string;
  label: string;
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  meta: string;
  description: string;
}

export interface ProjectImage {
  /** Path under /public, e.g. "/projects/app-one/1.png". Leave undefined to render a placeholder. */
  src?: string;
  alt: string;
}

export interface Project {
  name: string;
  type: string;
  description: string;
  /** Live App Store URL. Omit (or leave undefined) while the app is unreleased — the card shows a "Coming soon" badge instead. */
  appStoreUrl?: string;
  /** Privacy policy URL. Can be a path to a static page under /public, e.g. "/orbit-privacy.html". */
  privacyUrl: string;
  images: ProjectImage[];
}

export interface SiteConfig {
  name: string;
  /** Name split into display lines for the hero heading, e.g. ["Vladyslav", "Dikhtiaruk"]. */
  nameLines: string[];
  role: string;
  tagline: string;
  email: string;
  location: string;
  linkedinUrl: string;
}
