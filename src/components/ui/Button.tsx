import Link from 'next/link'
import type { ReactNode } from 'react'

type Variant = 'primary' | 'secondary' | 'ghost'

const styles: Record<Variant, string> = {
  primary:
    'bg-signal-400 text-ink-950 hover:bg-signal-300 shadow-[0_0_0_1px_rgb(127_243_223/0.4),0_8px_30px_-8px_rgb(63_224_197/0.55)]',
  secondary: 'border border-line-strong bg-white/[0.04] text-fg hover:bg-white/[0.08] hover:border-white/25',
  ghost: 'text-fg-muted hover:text-fg hover:bg-white/[0.05]',
}

export function Button({
  href,
  children,
  variant = 'primary',
  external = false,
  download = false,
  className = '',
  ariaLabel,
}: {
  href: string
  children: ReactNode
  variant?: Variant
  external?: boolean
  download?: boolean
  className?: string
  ariaLabel?: string
}) {
  const cls = `inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-all duration-200 active:scale-[0.98] ${styles[variant]} ${className}`
  // Plain anchors for files, mail links and other sites; next/link only for in-app routes.
  if (external || download || /^(mailto:|https?:)/.test(href)) {
    return (
      <a
        href={href}
        className={cls}
        aria-label={ariaLabel}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        {...(download ? { download: '' } : {})}
      >
        {children}
      </a>
    )
  }
  return (
    <Link href={href} className={cls} aria-label={ariaLabel}>
      {children}
    </Link>
  )
}
