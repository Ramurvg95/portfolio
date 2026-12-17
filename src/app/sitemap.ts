import type { MetadataRoute } from 'next'
import { profile } from '@/data/profile'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  const base = profile.siteUrl.replace(/\/$/, '')
  return [
    { url: `${base}/`, changeFrequency: 'monthly', priority: 1 },
    { url: `${base}/projects/calldeck-ai/`, changeFrequency: 'monthly', priority: 0.9 },
  ]
}
