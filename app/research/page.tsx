import Link from 'next/link'
import type { Route } from 'next'
import { SiteHeader } from '@/components/layout/site-header'
import { SiteFooter } from '@/components/layout/site-footer'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { PROFESSOR } from '@/lib/data/contacts'
import { ArrowRight, BookOpen } from '@/components/ui/icons'

export const metadata = {
  title: 'Research — UPBI Ignite',
  description:
    "The academic foundation behind UPBI's 80-step methodology — Dr. Michael H. Morris's research on entrepreneurship under adversity.",
}

const RESEARCH_AREAS = [
  {
    title: 'Entrepreneurship under adversity',
    body: "How financial scarcity, social isolation, and disrupted networks change which startup advice actually helps and which is counterproductive. The Stepwise Method emerged from this work.",
  },
  {
    title: 'The 80-step framework',
    body: 'Why this specific sequence — and not five-year-planning theater — produces entrepreneurs who reach stable revenue. Published as the 80 Steps to Sustainability Guide in three languages.',
  },
  {
    title: 'Mentor matching and engagement',
    body: 'What makes a mentor-entrepreneur pairing actually work: industry overlap, stage match, and the structured 4-hour engagement model UPBI mentors follow.',
  },
  {
    title: 'Financial literacy for the underbanked',
    body: 'The 10-module financial literacy curriculum — bookkeeping, breakeven, profit model, cash flow — designed for entrepreneurs who&apos;ve never had a savings account, much less a balance sheet.',
  },
]

export default function ResearchPage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" className="bg-cream-100">
        <header className="border-border border-b px-6 pt-24 pb-14 sm:pt-32">
          <div className="mx-auto max-w-3xl">
            <p
              className="mb-4 text-xs font-semibold uppercase"
              style={{
                color: 'var(--color-gold-700)',
                letterSpacing: 'var(--tracking-eyebrow)',
                fontFamily: 'var(--font-sans)',
              }}
            >
              The academic foundation
            </p>
            <h1
              className="font-display text-navy-900 text-balance font-bold"
              style={{
                fontSize: 'clamp(2.25rem, 5vw, 3.75rem)',
                lineHeight: '1.05',
                letterSpacing: '-0.02em',
              }}
            >
              Research.
            </h1>
            <div
              aria-hidden="true"
              className="bg-amber-500 mt-6 h-[3px] w-12 rounded-full"
            />
            <p className="text-ink-secondary mt-6 text-lg leading-relaxed">
              UPBI is a research program. Every method we use — the 80 steps,
              the financial-literacy curriculum, the mentor playbook, the
              profit-model framework — is grounded in {PROFESSOR.shortName}
              &apos;s body of work at Notre Dame.
            </p>
          </div>
        </header>

        <section className="px-6 py-16">
          <div className="mx-auto max-w-4xl">
            <h2 className="font-display text-navy-900 mb-3 text-2xl font-bold">
              Active research areas.
            </h2>
            <div
              aria-hidden="true"
              className="bg-amber-500 mb-8 h-[2px] w-10 rounded-full"
            />
            <div className="grid gap-5 md:grid-cols-2">
              {RESEARCH_AREAS.map((a, i) => (
                <Card key={a.title} className="bg-cream-50 border-border">
                  <CardContent className="p-6">
                    <span className="text-amber-700 mb-2 inline-block text-xs font-semibold uppercase tracking-wide">
                      Area {String(i + 1).padStart(2, '0')}
                    </span>
                    <h3 className="font-display text-navy-900 text-lg font-bold leading-snug">
                      {a.title}
                    </h3>
                    <p
                      className="text-ink-secondary mt-3 text-sm leading-relaxed"
                      dangerouslySetInnerHTML={{ __html: a.body }}
                    />
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-cream-50 border-border border-t px-6 py-16">
          <div className="mx-auto max-w-4xl">
            <h2 className="font-display text-navy-900 mb-3 text-2xl font-bold">
              Publications &amp; press.
            </h2>
            <div
              aria-hidden="true"
              className="bg-amber-500 mb-8 h-[2px] w-10 rounded-full"
            />
            <Card className="border-border bg-cream-100">
              <CardContent className="p-8 text-center">
                <BookOpen
                  aria-hidden="true"
                  className="text-amber-700 mx-auto size-6"
                />
                <p className="text-ink-secondary mt-4 text-sm leading-relaxed">
                  Full publication list pending. The reference page on
                  upbi.org tracks the academic side of UPBI&apos;s output.
                </p>
                <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                  <Button asChild variant="outline">
                    <a
                      href="https://upbi.org/research/"
                      rel="noopener noreferrer"
                    >
                      View research on upbi.org
                      <ArrowRight />
                    </a>
                  </Button>
                  <Button asChild variant="ghost">
                    <a
                      href="https://mendoza.nd.edu"
                      rel="noopener noreferrer"
                    >
                      Mendoza College of Business
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="border-border border-t px-6 py-16">
          <div className="mx-auto max-w-4xl">
            <h2 className="font-display text-navy-900 mb-3 text-2xl font-bold">
              The 80 Steps Guide.
            </h2>
            <div
              aria-hidden="true"
              className="bg-amber-500 mb-8 h-[2px] w-10 rounded-full"
            />
            <p className="text-ink-secondary mb-8 max-w-2xl text-base leading-relaxed">
              The published version of the curriculum, available in three
              languages. Free for any entrepreneur or partner organization.
            </p>
            <div className="grid gap-4 sm:grid-cols-3">
              {[
                { lang: 'English', code: 'en' },
                { lang: 'Español', code: 'es' },
                { lang: 'Kiswahili', code: 'sw' },
              ].map((item) => (
                <Card key={item.code} className="bg-cream-50 border-border">
                  <CardContent className="p-5">
                    <Badge variant="muted" className="mb-3 text-xs">
                      PDF
                    </Badge>
                    <p className="font-display text-navy-900 text-lg font-bold">
                      80 Steps Guide
                    </p>
                    <p className="text-ink-secondary mt-1 text-sm">
                      {item.lang}
                    </p>
                    <Button
                      asChild
                      variant="ghost"
                      size="sm"
                      className="mt-3"
                    >
                      <a
                        href={`/curriculum/80-steps-${item.code}.pdf`}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Download <ArrowRight />
                      </a>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
            <p className="text-ink-muted mt-6 text-xs">
              PDFs mirror the published versions on igniteupbi.org. Pending
              local copy — until then the download buttons 404 by design.
            </p>
          </div>
        </section>

        <section className="bg-cream-50 border-border border-t px-6 py-16">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-ink-secondary text-sm leading-relaxed">
              Questions about the research, citations, or collaboration?
            </p>
            <div className="mt-5">
              <Button asChild>
                <Link href={'/contact' as Route}>
                  Reach the program team <ArrowRight />
                </Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
