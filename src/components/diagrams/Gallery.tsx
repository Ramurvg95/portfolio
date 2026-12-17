'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import Image from 'next/image'
import { useCallback, useEffect, useRef, useState } from 'react'

export interface Shot {
  src: string
  alt: string
  caption: string
}

/** Screenshot grid with a keyboard-accessible lightbox. */
export function Gallery({ shots }: { shots: readonly Shot[] }) {
  const [open, setOpen] = useState<number | null>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const lastTrigger = useRef<HTMLButtonElement | null>(null)

  const close = useCallback(() => {
    setOpen(null)
    lastTrigger.current?.focus()
  }, [])
  const step = useCallback((d: number) => setOpen((i) => (i === null ? i : (i + d + shots.length) % shots.length)), [shots.length])

  useEffect(() => {
    if (open === null) return
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open, close, step])

  const shot = open === null ? null : shots[open]

  return (
    <>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {shots.map((s, i) => (
          <li key={s.src}>
            <button
              type="button"
              onClick={(e) => {
                lastTrigger.current = e.currentTarget
                setOpen(i)
              }}
              className="group block w-full overflow-hidden rounded-xl border border-line bg-ink-900 text-left transition hover:border-line-strong"
              aria-label={`Enlarge screenshot: ${s.caption}`}
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image src={s.src} alt={s.alt} fill sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" className="object-cover object-top transition duration-500 group-hover:scale-[1.03]" />
              </div>
              <p className="border-t border-line px-4 py-3 text-sm text-fg-muted">{s.caption}</p>
            </button>
          </li>
        ))}
      </ul>

      <AnimatePresence>
        {shot ? (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={shot.caption}
            className="fixed inset-0 z-[90] flex flex-col bg-ink-950/92 p-4 backdrop-blur-md sm:p-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
          >
            <div className="mx-auto flex w-full max-w-6xl items-center justify-between pb-4" onClick={(e) => e.stopPropagation()}>
              <p className="text-sm text-fg-muted">
                {open! + 1} / {shots.length} · {shot.caption}
              </p>
              <button ref={closeRef} type="button" onClick={close} aria-label="Close" className="grid size-10 place-items-center rounded-full border border-line-strong text-fg hover:bg-white/[0.06]">
                <X className="size-4" />
              </button>
            </div>
            <div className="relative mx-auto flex min-h-0 w-full max-w-6xl flex-1 items-center" onClick={(e) => e.stopPropagation()}>
              <button type="button" onClick={() => step(-1)} aria-label="Previous screenshot" className="absolute left-2 z-10 grid size-10 place-items-center rounded-full border border-line-strong bg-ink-900/80 text-fg hover:bg-ink-800">
                <ChevronLeft className="size-5" />
              </button>
              <div className="relative h-full w-full">
                <Image src={shot.src} alt={shot.alt} fill sizes="100vw" className="object-contain" />
              </div>
              <button type="button" onClick={() => step(1)} aria-label="Next screenshot" className="absolute right-2 z-10 grid size-10 place-items-center rounded-full border border-line-strong bg-ink-900/80 text-fg hover:bg-ink-800">
                <ChevronRight className="size-5" />
              </button>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  )
}
