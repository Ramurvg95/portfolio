import { ImageResponse } from 'next/og'
import { OgCard, ogSize } from '@/components/og/OgCard'

export const dynamic = 'force-static'
export const size = ogSize
export const contentType = 'image/png'
export const alt = 'Ram Venkatesh: Python Full Stack Developer and Agentic AI Engineer. Stripe, PayPal, Meta.'

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <OgCard
        eyebrow="Portfolio"
        title="Ram Venkatesh"
        subtitle="Python Full Stack Developer · Agentic AI Engineer"
        chips={['Stripe', 'PayPal', 'Meta', 'FastAPI · React · LangGraph · AWS']}
      />
    ),
    size,
  )
}
