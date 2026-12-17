import { ImageResponse } from 'next/og'
import { OgCard, ogSize } from '@/components/og/OgCard'

export const dynamic = 'force-static'
export const size = ogSize
export const contentType = 'image/png'
export const alt = 'Calldeck AI case study: an AI phone receptionist for local businesses, on AWS.'

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <OgCard
        eyebrow="Case study · Ram Venkatesh"
        title="Calldeck AI"
        subtitle="An AI phone receptionist for local businesses: safety enforced in code, 1,852 tests, 17 architecture decisions."
        chips={['.NET 10', 'React', 'DynamoDB', 'AWS Lambda', 'Vapi']}
      />
    ),
    size,
  )
}
