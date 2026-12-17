import { ImageResponse } from 'next/og'
import { OgCard, ogSize } from '@/components/og/OgCard'

export const dynamic = 'force-static'
/** Served as a real .png file so social sites get image/png with no redirect. */
export function GET() {
  return new ImageResponse(
    (
      <OgCard
        eyebrow="Portfolio"
        title="Ram Venkatesh"
        subtitle="Python Full Stack Developer · Agentic AI Engineer"
        chips={['Stripe', 'PayPal', 'Meta', 'FastAPI · React · LangGraph · AWS']}
      />
    ),
    ogSize,
  )
}
