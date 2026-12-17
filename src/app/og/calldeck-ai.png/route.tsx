import { ImageResponse } from 'next/og'
import { OgCard, ogSize } from '@/components/og/OgCard'

export const dynamic = 'force-static'
/** Served as a real .png file so social sites get image/png with no redirect. */
export function GET() {
  return new ImageResponse(
    (
      <OgCard
        eyebrow="Case study · Ram Venkatesh"
        title="Calldeck AI"
        subtitle="An AI phone receptionist for local businesses: safety enforced in code, 1,852 tests, 17 architecture decisions."
        chips={['.NET 10', 'React', 'DynamoDB', 'AWS Lambda', 'Vapi']}
      />
    ),
    ogSize,
  )
}
