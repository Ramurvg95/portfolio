import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono, Instrument_Serif } from 'next/font/google'
import { Footer } from '@/components/Footer'
import { Nav } from '@/components/Nav'
import { profile } from '@/data/profile'
import './globals.css'

const geistSans = Geist({ subsets: ['latin'], variable: '--font-geist-sans', display: 'swap' })
const geistMono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono', display: 'swap' })
const instrument = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  variable: '--font-instrument',
  display: 'swap',
})

const homeImage = {
  url: '/og/home.png',
  width: 1200,
  height: 630,
  alt: 'Ram Venkatesh: Python Full Stack Developer and Agentic AI Engineer. Stripe, PayPal, Meta.',
}

const title = `${profile.name} · Python Full Stack & Agentic AI Engineer`
const description =
  'Python full stack developer and agentic AI engineer with 5+ years at Stripe, PayPal and Meta. FastAPI, React, LangGraph, AWS and GCP. Featured: Calldeck AI, an AI phone receptionist on AWS.'

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: { default: title, template: `%s · ${profile.name}` },
  description,
  applicationName: `${profile.name} Portfolio`,
  authors: [{ name: profile.name, url: profile.linkedin }],
  keywords: [
    'Python Full Stack Developer', 'Agentic AI Engineer', 'FastAPI', 'React', 'LangGraph', 'LangChain', 'MCP', 'RAG',
    'AWS', 'GCP', 'Kubernetes', 'Terraform', profile.name,
  ],
  alternates: { canonical: '/' },
  openGraph: { type: 'website', title, description, siteName: profile.name, url: '/', images: [homeImage] },
  twitter: { card: 'summary_large_image', title, description, images: [homeImage.url] },
  robots: { index: true, follow: true },
}

export const viewport: Viewport = {
  themeColor: '#05070b',
  colorScheme: 'dark',
}

const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: profile.name,
  jobTitle: profile.roles[0],
  address: { '@type': 'PostalAddress', addressLocality: 'San Francisco', addressRegion: 'CA' },
  sameAs: [profile.linkedin, profile.github],
  alumniOf: 'University of Nebraska Omaha',
  knowsAbout: ['Python', 'FastAPI', 'React', 'Agentic AI', 'LangGraph', 'AWS', 'GCP'],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // suppressHydrationWarning: the inline script below adds the `js` class to <html> before React hydrates.
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} ${instrument.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body className="min-h-dvh overflow-x-clip">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-lg focus:bg-signal-400 focus:px-4 focus:py-2 focus:text-ink-950"
        >
          Skip to content
        </a>
        <Nav />
        <main id="main">{children}</main>
        <Footer />
        <script
          type="application/ld+json"
          // JSON-LD for search engines; the content is static and built from our own data.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </body>
    </html>
  )
}
