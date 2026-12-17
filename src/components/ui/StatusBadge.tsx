import type { Status } from '@/data/calldeck'

const map: Record<Status, { label: string; cls: string; dot: string }> = {
  live: { label: 'Implemented', cls: 'text-signal-300 border-signal-400/30 bg-signal-400/10', dot: 'bg-signal-400' },
  progress: { label: 'In progress', cls: 'text-amber-glow border-amber-glow/30 bg-amber-glow/10', dot: 'bg-amber-glow' },
  planned: { label: 'Planned', cls: 'text-fg-muted border-line-strong bg-white/[0.03]', dot: 'bg-fg-subtle' },
}

export function StatusBadge({ status }: { status: Status }) {
  const s = map[status]
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium ${s.cls}`}>
      <span aria-hidden className={`size-1.5 rounded-full ${s.dot}`} />
      {s.label}
    </span>
  )
}
