import type {
  NavItem,
  HeroChip,
  StatItem,
  ExperienceItem,
  Project,
} from './types';

export const navItems: NavItem[] = [
  { id: 'about', label: 'About' },
  { id: 'work', label: 'Work' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];

// Positioned in the top/bottom edge bands only (roughly 0-22% and 80-100% of
// hero height) so they never collide with the centered title/CTA column,
// which occupies the middle band across viewport sizes.
export const heroChips: HeroChip[] = [
  { label: 'Swift', top: '13%', left: '8%', animation: 'floatA 7s ease-in-out infinite', parallaxFactor: 22 },
  { label: 'SwiftUI', top: '84%', left: '6%', animation: 'floatB 8s ease-in-out infinite .4s', parallaxFactor: -18 },
  { label: 'UIKit', top: '15%', left: '82%', animation: 'floatC 6.5s ease-in-out infinite .2s', parallaxFactor: 20 },
  { label: 'Kotlin', top: '86%', left: '80%', animation: 'floatA 9s ease-in-out infinite 1s', parallaxFactor: -24 },
  { label: 'Clean Architecture', top: '93%', left: '60%', animation: 'floatB 7.5s ease-in-out infinite .3s', parallaxFactor: 16 },
  { label: 'Fintech', top: '6%', left: '44%', animation: 'floatC 8.5s ease-in-out infinite .8s', parallaxFactor: -16 },
];

export const aboutCopy = {
  professionally:
    'iOS Engineer with 2.5+ years of experience building and shipping production mobile apps in Swift and SwiftUI. Currently at TransferGo, working on a modular Clean Architecture iOS app serving a fintech platform with 8M+ customers across 34 countries and $10B+ in transactions processed. Also experienced with Android and Kotlin, though iOS is where I focus most of my time.',
  personally:
    "Based in Kraków, Poland. I like the craft side of mobile — clean architecture, smooth interactions, the details that make an app feel right in your hand. Outside of work I'm usually still tinkering with side projects or reading up on what's new in the Apple ecosystem.",
};

export const stats: StatItem[] = [
  { value: 2.5, decimals: 1, suffix: '+', label: 'Years of experience' },
  { value: 8, decimals: 0, suffix: 'M+', label: 'Customers served' },
  { value: 34, decimals: 0, suffix: '', label: 'Countries' },
  { value: 10, decimals: 0, suffix: 'B+', label: 'Processed volume' },
];

export const experience: ExperienceItem[] = [
  {
    role: 'Junior iOS Engineer',
    company: 'TransferGo',
    period: 'Oct 2025 — Present',
    meta: 'Full-time · Hybrid · Kraków, Poland',
    description:
      'Working on a modular Clean Architecture iOS app (Swift, SwiftUI, UIKit) serving a fintech platform with 8M+ customers across 34 countries, with $10B+ in transactions processed.',
  },
  {
    role: 'iOS Developer',
    company: 'Leadsdoit',
    period: 'Sep 2024 — Oct 2025',
    meta: 'Freelance · Remote · Kraków, Poland',
    description: 'Built iOS apps from scratch through to App Store release.',
  },
  {
    role: 'Mobile Application Developer',
    company: 'KLM Royal Dutch Airlines',
    period: 'Oct 2023 — Feb 2024',
    meta: 'Internship · On-site · Amstelveen, Netherlands',
    description:
      'Contributed to the "KLM Houses" app, letting Business Class passengers order a ceramic Delft house collectible.',
  },
];

export const skills: string[] = [
  'Swift',
  'SwiftUI',
  'UIKit',
  'Kotlin',
  'Clean Architecture',
  'Xcode',
  'Git',
  'App Store Deployment',
];

export const projects: Project[] = [
  {
    name: 'Orbit',
    type: 'iOS App · SwiftUI · Firebase',
    description:
      "A calm, privacy-first app for staying close to the people who matter. One tap sends “I'm safe” after an air-raid alert, asks your whole circle “How are you?”, or sends a quiet touch — no noisy chats, no ads, no tracking. Built in SwiftUI on a modular Clean Architecture core with a Firebase backend: anonymous auth, Firestore, Cloud Functions, and actionable push via APNs.",
    // Not on the App Store yet — preparing for release. The card shows a "Coming soon" badge.
    privacyUrl: '/orbit-privacy.html',
    images: [
      { src: '/projects/orbit/05.jpg', alt: 'Orbit — circles for family, friends and couples on the home screen' },
      { src: '/projects/orbit/01.jpg', alt: 'Orbit — a notification confirming everyone is safe' },
      { src: '/projects/orbit/03.jpg', alt: "Orbit — asking the whole circle “How are you?” with the orbit view" },
      { src: '/projects/orbit/02.jpg', alt: "Orbit — the “I'm safe” confirmation sheet" },
      { src: '/projects/orbit/04.jpg', alt: 'Orbit — replying straight from a lock-screen notification' },
      { src: '/projects/orbit/06.jpg', alt: 'Orbit — no ads, no phone number, no unnecessary data' },
    ],
  },
];
