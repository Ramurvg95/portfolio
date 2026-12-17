import { ArrowRight, Download, MapPin } from 'lucide-react'
import { profile } from '@/data/profile'
import { GithubIcon, LinkedinIcon } from '../ui/BrandIcons'
import { Button } from '../ui/Button'
import { CallTrace } from './CallTrace'

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative isolate overflow-hidden pt-32 pb-6 sm:pt-40 sm:pb-10">
      <Backdrop />
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.15fr_1fr] lg:gap-10">
        <div>
          <p className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs tracking-wide text-fg-muted">
            {profile.roles.map((r, i) => (
              <span key={r} className="flex items-center gap-2">
                {i > 0 ? <span aria-hidden className="text-fg-subtle">/</span> : null}
                <span className={i === 0 ? 'text-signal-300' : ''}>{r}</span>
              </span>
            ))}
          </p>

          <h1 id="hero-title" className="mt-6 text-[2.6rem] leading-[1.04] font-semibold tracking-tight text-balance sm:text-6xl lg:text-[4.1rem]">
            <span className="block text-fg-muted text-2xl font-normal tracking-normal sm:text-3xl">{profile.name}</span>
            <span className="mt-3 block">
              I build <span className="font-display font-normal italic text-gradient">intelligent</span>,{' '}
              scalable software that holds up in production.
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-fg-muted text-pretty">{profile.intro}</p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Button href="/#projects">
              View projects <ArrowRight className="size-4" aria-hidden />
            </Button>
            <Button href={profile.resume} variant="secondary" download>
              <Download className="size-4" aria-hidden /> Download resume
            </Button>
            <div className="ml-1 flex items-center gap-1">
              <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile" className="grid size-10 place-items-center rounded-full text-fg-muted transition hover:bg-white/[0.06] hover:text-fg">
                <GithubIcon className="size-[18px]" />
              </a>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile" className="grid size-10 place-items-center rounded-full text-fg-muted transition hover:bg-white/[0.06] hover:text-fg">
                <LinkedinIcon className="size-[18px]" />
              </a>
            </div>
          </div>

          <dl className="mt-12 grid max-w-lg grid-cols-3 gap-6 border-t border-line pt-6">
            <div>
              <dt className="text-xs text-fg-subtle">Experience</dt>
              <dd className="mt-1 font-medium">{profile.yearsExperience} years</dd>
            </div>
            <div>
              <dt className="text-xs text-fg-subtle">Most recently</dt>
              <dd className="mt-1 font-medium">Stripe · PayPal · Meta</dd>
            </div>
            <div>
              <dt className="text-xs text-fg-subtle">Based in</dt>
              <dd className="mt-1 flex items-center gap-1 font-medium">
                <MapPin className="size-3.5 text-fg-subtle" aria-hidden /> San Francisco
              </dd>
            </div>
          </dl>
        </div>

        <CallTrace />
      </div>
    </section>
  )
}

function Backdrop() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
      <div className="grid-bg absolute inset-0" />
      <div className="absolute -top-40 left-[8%] h-[520px] w-[520px] animate-drift rounded-full bg-signal-500/[0.14] blur-[120px]" />
      <div className="absolute top-10 right-[-8%] h-[460px] w-[460px] animate-drift rounded-full bg-cyan-glow/[0.10] blur-[120px] [animation-delay:-9s]" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-ink-950" />
    </div>
  )
}
