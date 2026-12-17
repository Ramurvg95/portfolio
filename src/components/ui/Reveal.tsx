'use client'

import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react'

/**
 * Fades content up once when it scrolls into view.
 *
 * CSS does the animation (see `.reveal` in globals.css). Content is hidden only when the `js` class is on <html>
 * (set before paint), so it stays visible without JavaScript, and the reduced-motion media query shows it at once.
 */

/**
 * Fallback for fast jumps (anchor links, instant scrolls): an element can pass through the viewport between two
 * frames without the IntersectionObserver ever seeing it, and would stay hidden above the fold. On scroll, reveal
 * every pending element whose top is above the bottom of the viewport. Registered once for the whole page.
 */
let fallbackInstalled = false
function installScrollFallback() {
  if (fallbackInstalled || typeof window === 'undefined') return
  fallbackInstalled = true
  let queued = false
  const sweep = () => {
    queued = false
    const limit = window.innerHeight
    document.querySelectorAll<HTMLElement>('.reveal:not(.in)').forEach((el) => {
      if (el.getBoundingClientRect().top < limit) el.classList.add('in')
    })
  }
  window.addEventListener(
    'scroll',
    () => {
      if (!queued) {
        queued = true
        requestAnimationFrame(sweep)
      }
    },
    { passive: true },
  )
}

export function Reveal({
  children,
  delay = 0,
  className = '',
  as: Tag = 'div',
}: {
  children: ReactNode
  delay?: number
  className?: string
  as?: 'div' | 'li' | 'article'
}) {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    installScrollFallback()
    if (typeof IntersectionObserver === 'undefined') {
      el.classList.add('in')
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add('in')
            io.unobserve(e.target)
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const style = delay ? ({ '--reveal-delay': `${delay}s` } as CSSProperties) : undefined
  return (
    // The ref type is shared across the three possible tags.
    <Tag ref={ref as React.Ref<never>} className={`reveal ${className}`} style={style}>
      {children}
    </Tag>
  )
}
