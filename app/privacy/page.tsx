import { SiteHeader } from '@/components/layout/site-header'
import { SiteFooter } from '@/components/layout/site-footer'

export const metadata = {
  title: 'Privacy — UPBI Ignite',
}

export default function PrivacyPage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" className="bg-cream-100">
        <article className="prose-policy mx-auto max-w-3xl px-6 pt-24 pb-20 sm:pt-32">
          <p
            className="mb-4 text-xs font-semibold uppercase"
            style={{
              color: 'var(--color-gold-700)',
              letterSpacing: 'var(--tracking-eyebrow)',
              fontFamily: 'var(--font-sans)',
            }}
          >
            Legal
          </p>
          <h1
            className="font-display text-navy-900 text-balance font-bold"
            style={{
              fontSize: 'clamp(2.25rem, 5vw, 3.5rem)',
              lineHeight: '1.05',
              letterSpacing: '-0.02em',
            }}
          >
            Privacy.
          </h1>
          <div
            aria-hidden="true"
            className="bg-amber-500 mt-6 h-[3px] w-12 rounded-full"
          />
          <p className="text-ink-muted mt-6 text-sm">
            Effective: <strong>2026-05-18</strong> (placeholder — final review pending)
          </p>

          <div className="text-ink-secondary mt-10 space-y-8 text-base leading-relaxed">
            <section>
              <h2 className="font-display text-navy-900 mb-2 text-2xl font-bold">
                The short version.
              </h2>
              <p>
                We collect what we need to run the program — your business
                progress data, your communications with coordinators, and (if
                you consent) your conversations with the Financial Guide. We
                don&apos;t sell anything. We don&apos;t share individual
                records outside the program team. Educational records are
                protected under FERPA.
              </p>
            </section>

            <section>
              <h2 className="font-display text-navy-900 mb-2 text-2xl font-bold">
                What we collect.
              </h2>
              <ul className="list-disc space-y-2 pl-6">
                <li>
                  <strong>Application data</strong> — name, email, city,
                  country, business name and stage, the answers you give on
                  the application form.
                </li>
                <li>
                  <strong>Progress data</strong> — which of the 80 steps
                  you&apos;ve completed, business metrics you share with
                  coordinators (revenue, employees), session notes coordinators
                  write.
                </li>
                <li>
                  <strong>Conversations</strong> — if you turn on AI consent
                  in your preferences, summaries of your Financial Guide chats
                  are saved to your participant record. You see a confirmation
                  card before anything is written.
                </li>
                <li>
                  <strong>Account data</strong> — your authentication tokens,
                  language preference, notification settings.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="font-display text-navy-900 mb-2 text-2xl font-bold">
                Who can see your record.
              </h2>
              <p>
                Your assigned coordinator. Your matched mentor (only the
                summary information you&apos;ve consented to share). Program
                administrators at the McKenna Center. Anthropic processes the
                content of your Financial Guide messages under a Zero Data
                Retention agreement.
              </p>
            </section>

            <section>
              <h2 className="font-display text-navy-900 mb-2 text-2xl font-bold">
                Your rights.
              </h2>
              <ul className="list-disc space-y-2 pl-6">
                <li>
                  <strong>Export your data.</strong> Request a complete ZIP
                  export of everything we have about you from the
                  Preferences page. (Live in Phase 1.)
                </li>
                <li>
                  <strong>Delete your data.</strong> Request soft deletion;
                  records are removed after a 30-day grace period.
                </li>
                <li>
                  <strong>Turn off AI logging.</strong> Toggle AI consent off
                  in Preferences. New conversations become ephemeral.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="font-display text-navy-900 mb-2 text-2xl font-bold">
                Sub-processors.
              </h2>
              <p>
                See [link to public sub-processor list — pending]. Current
                vendors include Anthropic (LLM), Supabase (database, auth,
                storage), Resend (transactional email), Twilio (international
                SMS), PostHog (product analytics).
              </p>
            </section>

            <section>
              <h2 className="font-display text-navy-900 mb-2 text-2xl font-bold">
                Contact.
              </h2>
              <p>
                Privacy questions: [privacy@upbi.org — placeholder]. McKenna
                Center for Human Development, Mendoza College of Business,
                Notre Dame, IN 46556.
              </p>
            </section>

            <p className="text-ink-muted text-sm italic">
              This page is a placeholder. The final privacy policy will be
              reviewed by Notre Dame&apos;s Office of General Counsel and ND
              IRB before public launch.
            </p>
          </div>
        </article>
      </main>
      <SiteFooter />
    </>
  )
}
