import { Button } from '@/components/ui/Button'

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[70vh] max-w-xl flex-col items-center justify-center px-5 pt-24 text-center">
      <p className="eyebrow">404</p>
      <h1 className="mt-4 text-4xl font-semibold tracking-tight">This page didn’t pick up.</h1>
      <p className="mt-4 text-fg-muted">The address may be mistyped, or the page has moved.</p>
      <div className="mt-8">
        <Button href="/">Back to home</Button>
      </div>
    </section>
  )
}
