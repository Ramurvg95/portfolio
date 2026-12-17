/**
 * Social preview card (1200×630) rendered by next/og at build time.
 * Satori supports only flexbox and a subset of CSS, so everything here is inline styles with display:flex.
 */

export const ogSize = { width: 1200, height: 630 }

const bars = [0.35, 0.6, 0.9, 0.55, 1, 0.7, 0.45, 0.8, 0.5, 0.3]

export function OgCard({
  eyebrow,
  title,
  accent,
  subtitle,
  chips,
}: {
  eyebrow: string
  title: string
  accent?: string
  subtitle: string
  chips: string[]
}) {
  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '64px 72px',
        background: '#05070b',
        backgroundImage:
          'radial-gradient(circle at 12% 0%, rgba(20,195,168,0.30), transparent 45%), radial-gradient(circle at 95% 20%, rgba(56,189,248,0.20), transparent 40%)',
        color: '#e8ecf3',
        fontFamily: 'sans-serif',
      }}
    >
      {/* Top row: monogram + eyebrow, waveform */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: 64,
              height: 64,
              borderRadius: 16,
              border: '2px solid rgba(63,224,197,0.55)',
              background: 'rgba(63,224,197,0.12)',
              color: '#7ff3df',
              fontSize: 26,
              fontWeight: 700,
              letterSpacing: 1,
            }}
          >
            RV
          </div>
          <div style={{ display: 'flex', fontSize: 22, letterSpacing: 4, color: '#3fe0c5', textTransform: 'uppercase' }}>
            {eyebrow}
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 7, height: 56 }}>
          {bars.map((h, i) => (
            <div key={i} style={{ width: 7, height: 56 * h, borderRadius: 4, background: '#3fe0c5', opacity: 0.85 }} />
          ))}
        </div>
      </div>

      {/* Title block */}
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', fontSize: 76, fontWeight: 700, lineHeight: 1.05, letterSpacing: -2 }}>
          <span>{title}</span>
          {accent ? <span style={{ color: '#7ff3df', marginLeft: 18 }}>{accent}</span> : null}
        </div>
        <div style={{ display: 'flex', marginTop: 22, fontSize: 32, color: '#9aa4b5', lineHeight: 1.3, maxWidth: 1000 }}>
          {subtitle}
        </div>
      </div>

      {/* Bottom row: chips + address */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', gap: 12 }}>
          {chips.map((c) => (
            <div
              key={c}
              style={{
                display: 'flex',
                padding: '10px 20px',
                borderRadius: 999,
                border: '1px solid rgba(255,255,255,0.16)',
                background: 'rgba(255,255,255,0.05)',
                fontSize: 22,
                color: '#e8ecf3',
              }}
            >
              {c}
            </div>
          ))}
        </div>
        <div style={{ display: 'flex', fontSize: 22, color: '#6b7586' }}>ram-venkatesh.vercel.app</div>
      </div>
    </div>
  )
}
