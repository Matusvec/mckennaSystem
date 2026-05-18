/**
 * Landing placeholder for the UPBI Ignite app.
 *
 * This page is intentionally minimal — it is replaced in full by the
 * Track H "New Public Site" work. Real hero content, navigation, and
 * marketing copy land there, not here.
 */
export default function HomePage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6 py-24 text-center">
      {/* Program badge */}
      <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-stone-500">
        McKenna Center · Notre Dame
      </p>

      {/* Headline — Fraunces via --font-display */}
      <h1
        className="mb-6 text-5xl font-bold leading-tight tracking-tight text-stone-900"
        style={{ fontFamily: 'var(--font-display)' }}
      >
        UPBI Ignite
      </h1>

      {/* Body — Plus Jakarta Sans via --font-sans (default body font) */}
      <p className="max-w-lg text-lg leading-relaxed text-stone-600">
        The entrepreneur operating system for UPBI Ignite is coming soon.
        Built on the 80&nbsp;Steps to Sustainability curriculum.
      </p>

      {/* Subtle status indicator */}
      <div className="mt-12 flex items-center gap-2 rounded-full border border-stone-200 bg-stone-50 px-4 py-2 text-sm text-stone-500">
        <span className="inline-block h-2 w-2 rounded-full bg-amber-400" />
        Building in progress
      </div>
    </main>
  )
}
