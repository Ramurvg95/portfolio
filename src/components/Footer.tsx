import { Mail } from 'lucide-react'
import { profile } from '@/data/profile'
import { GithubIcon, LinkedinIcon } from './ui/BrandIcons'

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-5 py-10 text-sm text-fg-subtle sm:flex-row sm:items-center sm:px-8">
        <p>
          © {new Date().getFullYear()} {profile.name}. Built with Next.js, TypeScript and Tailwind CSS.
        </p>
        <ul className="flex items-center gap-1">
          <li>
            <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="grid size-9 place-items-center rounded-full transition hover:bg-white/[0.06] hover:text-fg">
              <GithubIcon />
            </a>
          </li>
          <li>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="grid size-9 place-items-center rounded-full transition hover:bg-white/[0.06] hover:text-fg">
              <LinkedinIcon />
            </a>
          </li>
          <li>
            <a href={`mailto:${profile.email}`} aria-label="Email" className="grid size-9 place-items-center rounded-full transition hover:bg-white/[0.06] hover:text-fg">
              <Mail className="size-4" />
            </a>
          </li>
        </ul>
      </div>
    </footer>
  )
}
