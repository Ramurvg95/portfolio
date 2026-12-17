# Ram Venkatesh · Portfolio

Personal engineering portfolio: Next.js 16 (static export), React 19, TypeScript, Tailwind CSS 4, Framer Motion and
Lucide icons. No backend.

## Run

```bash
npm install
npm run dev          # http://localhost:3000
```

## Quality gate

```bash
npm run typecheck
npm run lint         # zero warnings allowed
npm run build        # static site in out/
npx playwright install chromium   # once
npm run test:e2e     # desktop + mobile: sections, links, interactions, overflow, visibility
```

## Deploy

`out/` is plain static files. Set the public address at build time so canonical URLs, the sitemap and Open Graph
tags are correct:

```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.example npm run build
```

Then host `out/` on Vercel, Netlify, GitHub Pages, or S3 + CloudFront.

## Content

All text lives in `src/data/`:

| File | Source of truth |
|---|---|
| `profile.ts`, `experience.ts`, `skills.ts` | The resume (`public/Ram-Venkatesh-Resume.pdf`) |
| `calldeck.ts` | The Calldeck AI repository: docs, ADRs, OpenSpec task lists, recorded test gates |
| `agentic.ts`, `architectures.ts` | Resume plus Calldeck; patterns are labelled as patterns |

The Calldeck screenshots in `public/projects/calldeck/` were captured from the real dashboard running locally
against DynamoDB Local, with six fictional test calls driven through the real webhook and tools.

When Calldeck progresses, update `features`, `calldeckStats` and `roadmap` in `src/data/calldeck.ts`.
