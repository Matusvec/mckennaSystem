/**
 * UPBI Ignite — "Coming Soon" landing page.
 *
 * Demonstrates the "Earned Authority" design language:
 *   - Warm cream backdrop (--color-background)
 *   - ND navy Fraunces display headline (authority)
 *   - Amber accent rule under the headline (energy / action)
 *   - ND gold eyebrow — institutional, ceremonial, restrained
 *   - Plus Jakarta Sans body copy (clarity)
 *   - Amber primary CTA
 *
 * This page is intentionally pre-marketing. It is replaced by the
 * Track H "New Public Site" phase. Do not add routing or content here.
 *
 * Hero structure: Named Expert + Outcome pattern from the design system.
 */
export default function HomePage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6 py-24">
      <div className="mx-auto w-full max-w-2xl">
        {/* ND Gold eyebrow — institutional, CEREMONIAL use only */}
        <p
          className="mb-5 text-sm font-semibold uppercase"
          style={{
            color: 'var(--color-gold-700)',
            letterSpacing: 'var(--tracking-eyebrow)',
            fontFamily: 'var(--font-sans)',
          }}
        >
          Notre Dame · McKenna Center
        </p>

        {/* Fraunces display headline — authority + outcome */}
        <h1
          style={{
            fontFamily: 'var(--font-display)',
            color: 'var(--color-navy-900)',
            fontSize: 'clamp(2.25rem, 5vw, 3.75rem)',
            fontWeight: 700,
            lineHeight: 'var(--leading-display)',
            letterSpacing: 'var(--tracking-display)',
          }}
        >
          80 Steps to a Sustainable Business
        </h1>

        {/* Amber accent rule — the signature Earned Authority decoration */}
        <div
          aria-hidden="true"
          style={{
            marginTop: '1.25rem',
            height: '3px',
            width: '3.5rem',
            borderRadius: '9999px',
            backgroundColor: 'var(--color-accent-rule)',
          }}
        />

        {/* Plus Jakarta Sans body — clarity and warmth */}
        <p
          className="mt-6 text-lg leading-relaxed"
          style={{
            color: 'var(--color-ink-secondary)',
            fontFamily: 'var(--font-sans)',
            maxWidth: '42ch',
          }}
        >
          The entrepreneur operating system for UPBI Ignite is coming soon.
          A personalized roadmap grounded in the professor&apos;s curriculum —
          from your first idea to stable, sustaining revenue.
        </p>

        {/* Amber primary CTA + muted secondary status chip */}
        <div className="mt-10 flex flex-wrap items-center gap-4">
          {/* Primary CTA — amber, always */}
          <button
            type="button"
            disabled
            aria-label="Application opens soon"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              paddingInline: '1.5rem',
              paddingBlock: '0.75rem',
              borderRadius: 'var(--radius)',
              backgroundColor: 'var(--color-accent)',
              color: 'var(--color-accent-foreground)',
              fontFamily: 'var(--font-sans)',
              fontSize: '0.9375rem',
              fontWeight: 600,
              opacity: 0.6,
              cursor: 'not-allowed',
              border: 'none',
            }}
          >
            Apply to the Program
            <span aria-hidden="true" style={{ fontSize: '1.1em' }}>→</span>
          </button>

          {/* Status chip — muted, informational */}
          <div
            role="status"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              paddingInline: '1rem',
              paddingBlock: '0.5rem',
              borderRadius: 'var(--radius-full)',
              border: '1px solid var(--color-border)',
              backgroundColor: 'var(--color-surface)',
              color: 'var(--color-muted)',
              fontFamily: 'var(--font-sans)',
              fontSize: '0.8125rem',
              fontWeight: 500,
            }}
          >
            {/* Amber pulsing dot — building in progress */}
            <span
              aria-hidden="true"
              style={{
                display: 'inline-block',
                height: '0.5rem',
                width: '0.5rem',
                borderRadius: '9999px',
                backgroundColor: 'var(--color-accent)',
              }}
            />
            Building in progress
          </div>
        </div>
      </div>
    </main>
  )
}
