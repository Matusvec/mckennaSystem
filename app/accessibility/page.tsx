import { SiteHeader } from '@/components/layout/site-header'
import { SiteFooter } from '@/components/layout/site-footer'

export const metadata = {
  title: 'Accessibility — UPBI Ignite',
}

export default function AccessibilityPage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" className="bg-cream-100">
        <article className="mx-auto max-w-3xl px-6 pt-24 pb-20 sm:pt-32">
          <p
            className="mb-4 text-xs font-semibold uppercase"
            style={{
              color: 'var(--color-gold-700)',
              letterSpacing: 'var(--tracking-eyebrow)',
              fontFamily: 'var(--font-sans)',
            }}
          >
            Inclusive design
          </p>
          <h1
            className="font-display text-navy-900 text-balance font-bold"
            style={{
              fontSize: 'clamp(2.25rem, 5vw, 3.5rem)',
              lineHeight: '1.05',
              letterSpacing: '-0.02em',
            }}
          >
            Accessibility statement.
          </h1>
          <div
            aria-hidden="true"
            className="bg-amber-500 mt-6 h-[3px] w-12 rounded-full"
          />

          <div className="text-ink-secondary mt-10 space-y-8 text-base leading-relaxed">
            <section>
              <p>
                Ignite is designed to meet{' '}
                <strong>WCAG 2.1 AA</strong> on every page, with{' '}
                <strong>AAA</strong> on primary body text wherever possible.
                We test on real low-cost Android devices, not only on a
                designer&apos;s laptop.
              </p>
            </section>

            <section>
              <h2 className="font-display text-navy-900 mb-2 text-2xl font-bold">
                What we&apos;ve built in.
              </h2>
              <ul className="list-disc space-y-2 pl-6">
                <li>
                  <strong>Skip-to-content</strong> link on every page,
                  visible on keyboard focus.
                </li>
                <li>
                  <strong>Keyboard navigation</strong> on every interactive
                  element, with visible amber focus rings.
                </li>
                <li>
                  <strong>Reduced motion.</strong> The{' '}
                  <code>prefers-reduced-motion</code> setting collapses every
                  non-essential animation to instant transitions.
                </li>
                <li>
                  <strong>Color contrast.</strong> Body text passes WCAG AA on
                  every surface in the palette. The ND gold accent is
                  reserved for non-text uses (eyebrow labels, milestone
                  badges) because it doesn&apos;t pass AA on body sizes.
                </li>
                <li>
                  <strong>Screen reader landmarks.</strong> Banner, navigation,
                  main, and complementary regions are properly labeled.
                </li>
                <li>
                  <strong>Form accessibility.</strong> Every input has a real{' '}
                  <code>{'<label>'}</code> (or aria-labelledby). Error
                  messages are tied to inputs via aria-describedby.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="font-display text-navy-900 mb-2 text-2xl font-bold">
                What&apos;s still in flight.
              </h2>
              <ul className="list-disc space-y-2 pl-6">
                <li>
                  Full keyboard and screen-reader audit (Phase 10 pre-launch).
                </li>
                <li>
                  Cheap-Android device verification — the{' '}
                  <code>/apply</code> form especially needs to be smooth on a
                  Moto E class device.
                </li>
                <li>
                  Multilingual translations (Spanish, Swahili) — coming in
                  Phase 8.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="font-display text-navy-900 mb-2 text-2xl font-bold">
                Tell us what doesn&apos;t work.
              </h2>
              <p>
                If you hit an accessibility barrier, send a note from the{' '}
                contact page and we&apos;ll fix it. Don&apos;t wait until the
                end of the program — we&apos;d rather hear about it now.
              </p>
            </section>
          </div>
        </article>
      </main>
      <SiteFooter />
    </>
  )
}
