import { expect, test, type Page } from '@playwright/test'

const sections = ['about', 'experience', 'projects', 'ai', 'architecture', 'skills', 'credentials', 'contact']

function trackErrors(page: Page) {
  const errors: string[] = []
  page.on('pageerror', (e) => errors.push(e.message))
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()))
  return errors
}

test('home renders every section without errors', async ({ page }) => {
  const errors = trackErrors(page)
  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Ram Venkatesh')
  for (const id of sections) await expect(page.locator(`section#${id}`)).toHaveCount(1)
  for (const company of ['Stripe', 'PayPal', 'Meta']) {
    await expect(page.locator('#experience').getByRole('heading', { name: new RegExp(company) })).toBeVisible()
  }
  await expect(page.getByText('Master of Science in Management Information Systems')).toBeVisible()
  expect(errors).toEqual([])
})

test('every in-page and internal link resolves', async ({ page, request }) => {
  test.setTimeout(90_000)
  for (const path of ['/', '/projects/calldeck-ai/']) {
    await page.goto(path)
    const hrefs = await page.locator('a[href]').evaluateAll((as) => as.map((a) => a.getAttribute('href')!))
    for (const href of new Set(hrefs)) {
      if (href.startsWith('mailto:')) continue
      if (/^https?:/.test(href)) continue
      const [p, hash] = href.split('#')
      const target = p || path
      const res = await request.get(target)
      expect(res.status(), `${href} on ${path}`).toBe(200)
      if (hash) {
        await page.goto(target)
        await expect(page.locator(`#${hash}`), `anchor #${hash}`).toHaveCount(1)
        await page.goto(path)
      }
    }
  }
})

test('external links open safely in a new tab', async ({ page }) => {
  await page.goto('/')
  const bad = await page.locator('a[target="_blank"]').evaluateAll((as) =>
    as.filter((a) => !(a.getAttribute('rel') ?? '').includes('noopener')).map((a) => a.getAttribute('href')),
  )
  expect(bad).toEqual([])
})

test('resume downloads as a PDF', async ({ request }) => {
  const res = await request.get('/Ram-Venkatesh-Resume.pdf')
  expect(res.status()).toBe(200)
  expect((await res.body()).subarray(0, 4).toString()).toBe('%PDF')
})

test('navigation scrolls to sections', async ({ page, isMobile }) => {
  await page.goto('/')
  if (isMobile) {
    await page.getByRole('button', { name: 'Open menu' }).click()
    await page.locator('#mobile-menu').getByRole('link', { name: 'Skills' }).click()
    await expect(page.locator('#mobile-menu')).toHaveCount(0)
  } else {
    await page.getByRole('navigation', { name: 'Primary' }).getByRole('link', { name: 'Skills' }).click()
  }
  await expect(page).toHaveURL(/#skills$/)
  await expect(page.locator('#skills-title')).toBeInViewport()
})

test('experience cards expand', async ({ page }) => {
  await page.goto('/#experience')
  const btn = page.locator('#experience').getByRole('button', { name: 'All responsibilities' }).first()
  await btn.click()
  await expect(page.getByText(/Temporal and Python for durable workflow execution/)).toBeVisible()
})

test('agentic AI tabs switch content and stay truthful', async ({ page }) => {
  await page.goto('/#ai')
  const ai = page.locator('#ai')
  await ai.getByRole('tab', { name: 'Intelligent model routing' }).click()
  await expect(ai.getByRole('tabpanel')).toContainText('27%')
  await ai.getByRole('tab', { name: 'Function calling' }).click()
  await expect(ai.getByRole('tabpanel')).toContainText('Calldeck AI')
  // Calldeck must never be cited for capabilities it doesn't use.
  for (const name of ['LangGraph', 'LangChain', 'RAG', 'Vector databases', 'Model Context Protocol', 'Multi-agent systems', 'Intelligent model routing']) {
    await ai.getByRole('tab', { name, exact: true }).click()
    // Wait for the new panel (the old one animates out first), then check its evidence.
    await expect(ai.getByRole('tabpanel').getByRole('heading', { level: 3 })).toHaveText(name)
    await expect(ai.getByRole('tabpanel')).not.toContainText('Calldeck AI')
  }
})

test('architecture diagrams are interactive', async ({ page }) => {
  await page.goto('/#architecture')
  const arch = page.locator('#architecture')
  await arch.getByRole('button', { name: /^Lambda/ }).click()
  await expect(arch.getByText(/reserved concurrency of 20/)).toBeVisible()
  await arch.getByRole('tab', { name: 'GCP delivery platform' }).click()
  await expect(arch.getByText('Pattern · from resume experience')).toBeVisible()
  await arch.getByRole('button', { name: /^GKE/ }).click()
  await expect(arch.getByText(/Horizontal scaling and fault-tolerant/)).toBeVisible()
})

test('case study: walkthrough, status and gallery', async ({ page }) => {
  const errors = trackErrors(page)
  await page.goto('/projects/calldeck-ai/')
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Calldeck AI')
  await page.getByRole('button', { name: 'Next step' }).click()
  await expect(page.getByText('Step 2 of 7')).toBeVisible()
  await page.getByRole('button', { name: /Step 5:/ }).click()
  await expect(page.getByText('Friday, December 18 at 10 AM')).toBeVisible()
  await expect(page.getByText('In progress').first()).toBeVisible()
  await expect(page.getByText('Planned').first()).toBeVisible()
  await page.getByRole('button', { name: /Enlarge screenshot/ }).first().click()
  const dialog = page.getByRole('dialog')
  await expect(dialog).toBeVisible()
  await page.keyboard.press('ArrowRight')
  await expect(dialog).toContainText('2 / 6')
  await page.keyboard.press('Escape')
  await expect(dialog).toHaveCount(0)
  expect(errors).toEqual([])
})

test('no horizontal overflow', async ({ page }) => {
  for (const path of ['/', '/projects/calldeck-ai/']) {
    await page.goto(path)
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
    expect(overflow, path).toBeLessThanOrEqual(0)
  }
})

test('images have alt text and pages have one h1', async ({ page }) => {
  for (const path of ['/', '/projects/calldeck-ai/']) {
    await page.goto(path)
    expect(await page.locator('img:not([alt])').count()).toBe(0)
    await expect(page.locator('h1')).toHaveCount(1)
  }
})

test('unknown pages show the 404', async ({ page }) => {
  const res = await page.goto('/does-not-exist/')
  expect(res?.status()).toBe(404)
})

// Regression: with reduced motion, revealed content once stayed at opacity 0.001 (Playwright's toBeVisible
// ignores opacity, so check the computed style directly).
for (const reducedMotion of ['reduce', 'no-preference'] as const) {
  test(`all content becomes fully visible (${reducedMotion} motion)`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion })
    for (const path of ['/', '/projects/calldeck-ai/']) {
      await page.goto(path)
      await page.evaluate(async () => {
        // Instant steps: the site uses smooth scrolling, which would lag behind a fast loop.
        for (let y = 0; y <= document.body.scrollHeight; y += 400) {
          window.scrollTo({ top: y, behavior: 'instant' })
          await new Promise((r) => setTimeout(r, 60))
        }
      })
      // Poll: transitions finish later when the machine is busy.
      await expect
        .poll(
          () =>
            page.locator('.reveal').evaluateAll((els) =>
              els.filter((el) => Number(getComputedStyle(el).opacity) < 0.99).map((el) => el.textContent?.slice(0, 40)),
            ),
          { message: path, timeout: 8000 },
        )
        .toEqual([])
    }
  })
}

// A single jump to the bottom (like following an anchor) skips the observer for everything in between;
// nothing above the viewport may stay hidden.
test('content skipped by a jump is still revealed', async ({ page }) => {
  for (const path of ['/', '/projects/calldeck-ai/']) {
    await page.goto(path)
    await page.waitForTimeout(300)
    await page.evaluate(() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'instant' }))
    await expect
      .poll(
        () =>
          page.locator('.reveal').evaluateAll((els) =>
            els
              .filter((el) => el.getBoundingClientRect().top < window.innerHeight)
              .filter((el) => Number(getComputedStyle(el).opacity) < 0.99)
              .map((el) => el.textContent?.slice(0, 40)),
          ),
        { message: path, timeout: 5000 },
      )
      .toEqual([])
  }
})

// Social previews: each page names a 1200x630 PNG that is served directly as image/png (no redirect).
test('social preview images are real PNGs', async ({ page, request }) => {
  for (const path of ['/', '/projects/calldeck-ai/']) {
    await page.goto(path)
    const og = await page.locator('meta[property="og:image"]').getAttribute('content')
    expect(og, path).toMatch(/\.png$/)
    const res = await request.get(new URL(og!).pathname, { maxRedirects: 0 })
    expect(res.status(), og!).toBe(200)
    expect(res.headers()['content-type']).toContain('image/png')
    await expect(page.locator('meta[property="og:image:width"]')).toHaveAttribute('content', '1200')
  }
})
