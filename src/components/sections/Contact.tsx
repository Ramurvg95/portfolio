'use client'

import { Check, Copy, Download, Mail, MapPin } from 'lucide-react'
import { useState } from 'react'
import { profile } from '@/data/profile'
import { GithubIcon, LinkedinIcon } from '../ui/BrandIcons'
import { Button } from '../ui/Button'
import { Reveal } from '../ui/Reveal'

export function Contact() {
  const [copied, setCopied] = useState(false)

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Clipboard can be blocked (insecure origin, permissions); fall back to the mail client.
      window.location.href = `mailto:${profile.email}`
    }
  }

  return (
    <section id="contact" aria-labelledby="contact-title" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal className="surface relative overflow-hidden px-6 py-14 text-center sm:px-12 sm:py-20">
          <div aria-hidden className="pointer-events-none absolute inset-0">
            <div className="grid-bg absolute inset-0" />
            <div className="absolute -bottom-40 left-1/2 h-80 w-[640px] -translate-x-1/2 rounded-full bg-signal-500/20 blur-[100px]" />
          </div>
          <div className="relative">
            <p className="eyebrow">Contact</p>
            <h2 id="contact-title" className="mx-auto mt-4 max-w-2xl text-3xl font-semibold tracking-tight text-balance sm:text-5xl">
              Let’s build something <span className="font-display font-normal italic text-gradient">intelligent</span>.
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-fg-muted">
              The fastest way to reach me is email or LinkedIn. I’m happy to walk through Calldeck’s architecture
              live.
            </p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
              <Button href={`mailto:${profile.email}`} external={false} className="!px-6">
                <Mail className="size-4" aria-hidden /> {profile.email}
              </Button>
              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex items-center gap-2 rounded-full border border-line-strong px-4 py-2.5 text-sm text-fg-muted transition hover:text-fg"
                aria-label="Copy email address"
              >
                {copied ? <Check className="size-4 text-signal-300" aria-hidden /> : <Copy className="size-4" aria-hidden />}
                <span aria-live="polite">{copied ? 'Copied' : 'Copy'}</span>
              </button>
            </div>

            <ul className="mt-8 flex flex-wrap items-center justify-center gap-3 text-sm">
              <li>
                <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="chip !py-2 !px-4 transition hover:!text-fg hover:border-line-strong">
                  <LinkedinIcon /> LinkedIn
                </a>
              </li>
              <li>
                <a href={profile.github} target="_blank" rel="noopener noreferrer" className="chip !py-2 !px-4 transition hover:!text-fg hover:border-line-strong">
                  <GithubIcon /> GitHub
                </a>
              </li>
              <li>
                <a href={profile.resume} download className="chip !py-2 !px-4 transition hover:!text-fg hover:border-line-strong">
                  <Download className="size-4" aria-hidden /> Resume (PDF)
                </a>
              </li>
              <li className="chip !py-2 !px-4">
                <MapPin className="size-4" aria-hidden /> {profile.location}
              </li>
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
