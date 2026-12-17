/**
 * Personal and professional facts. Source of truth: the resume (public/Ram-Venkatesh-Resume.pdf).
 * Nothing here may go beyond what the resume says.
 */

export const profile = {
  name: 'Ram Venkatesh',
  initials: 'RV',
  roles: ['Python Full Stack Developer', 'Agentic AI Engineer', 'Cloud Solutions Developer'],
  location: 'San Francisco, CA',
  email: 'ramrrr0510@gmail.com',
  linkedin: 'https://www.linkedin.com/in/ram-venkatesh95/',
  github: 'https://github.com/Ramurvg95',
  resume: '/Ram-Venkatesh-Resume.pdf',
  /** Set NEXT_PUBLIC_SITE_URL at build time to the hosted address (used for canonical URLs, sitemap, Open Graph). */
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000',
  yearsExperience: '5+',
  headline: 'I build intelligent, scalable software that holds up in production.',
  intro:
    'Python full stack developer with 5+ years of experience designing cloud-native applications across fintech and enterprise platforms. I work across FastAPI and React, specialize in agentic AI and LLM integration, and ship on AWS and GCP with CI/CD, testing and observability built in.',
  summary:
    'Python Full Stack Developer with 5+ years of experience designing scalable, cloud-native applications across fintech and enterprise platforms. Expertise in Python, FastAPI, React.js, TypeScript, REST APIs, microservices, and distributed systems, with specialization in Agentic AI, LLM integration, and intelligent workflow automation. Proficient in AWS, GCP, and CI/CD.',
} as const

export const nav = [
  { href: '/#about', label: 'About' },
  { href: '/#experience', label: 'Experience' },
  { href: '/#projects', label: 'Projects' },
  { href: '/#ai', label: 'Agentic AI' },
  { href: '/#architecture', label: 'Architecture' },
  { href: '/#skills', label: 'Skills' },
  { href: '/#contact', label: 'Contact' },
] as const

export const certifications = [
  { name: 'IBM Full Stack Software Developer Professional Certificate', issuer: 'IBM' },
  { name: 'HashiCorp Certified: Terraform Associate', issuer: 'HashiCorp' },
  { name: 'Generative AI Certification', issuer: 'Certification' },
] as const

export const education = {
  degree: 'Master of Science in Management Information Systems',
  school: 'University of Nebraska, Omaha',
} as const
