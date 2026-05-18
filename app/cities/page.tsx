import Link from 'next/link'
import type { Route } from 'next'
import { SiteHeader } from '@/components/layout/site-header'
import { SiteFooter } from '@/components/layout/site-footer'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  PARTNER_CITIES,
  CITY_COUNT_AT_2025_MEETING,
  citiesByCountry,
} from '@/lib/data/cities'
import { ArrowRight, Globe } from '@/components/ui/icons'

export const metadata = {
  title: 'Partner cities — UPBI Ignite',
  description: `${CITY_COUNT_AT_2025_MEETING}+ partner cities across the U.S., Latin America, and East Africa.`,
}

const COUNTRY_NAMES: Record<string, string> = {
  US: 'United States',
  EC: 'Ecuador',
  NG: 'Nigeria',
  CO: 'Colombia',
  KE: 'Kenya',
}

export default function CitiesPage() {
  const grouped = citiesByCountry()
  const countries = Object.keys(grouped).sort()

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
              The network
            </p>
            <h1
              className="font-display text-navy-900 text-balance font-bold"
              style={{
                fontSize: 'clamp(2.25rem, 5vw, 3.75rem)',
                lineHeight: '1.05',
                letterSpacing: '-0.02em',
              }}
            >
              Partner cities.
            </h1>
            <div
              aria-hidden="true"
              className="bg-amber-500 mt-6 h-[3px] w-12 rounded-full"
            />
            <p className="text-ink-secondary mt-6 text-lg leading-relaxed">
              {CITY_COUNT_AT_2025_MEETING}+ partner cities attended the
              second annual UPBI Partners&apos; Meeting in Atlanta in May
              2025. Below is the public roster — full list pending
              verification with each local coordinator.
            </p>
          </div>
        </header>

        <section className="px-6 py-16">
          <div className="mx-auto max-w-4xl space-y-12">
            {countries.map((country) => (
              <div key={country}>
                <h2 className="font-display text-navy-900 mb-5 flex items-center gap-3 text-2xl font-bold">
                  <Globe
                    aria-hidden="true"
                    className="text-amber-700 size-5"
                  />
                  {COUNTRY_NAMES[country] ?? country}
                  <span className="text-ink-muted text-sm font-normal">
                    ({grouped[country].length})
                  </span>
                </h2>
                <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {grouped[country].map((c) => (
                    <li key={c.slug}>
                      <Link
                        href={`/cities/${c.slug}` as Route}
                        className="bg-cream-50 border-border hover:border-border-strong focus-visible:outline-amber-500 flex items-start gap-3 rounded-md border p-4 transition focus-visible:outline-2 focus-visible:outline-offset-2"
                      >
                        <div className="bg-amber-100 text-amber-700 font-display flex size-10 shrink-0 items-center justify-center rounded-full text-base font-bold">
                          {c.name.slice(0, 1)}
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-ink text-sm font-semibold">
                            {c.name}
                          </p>
                          <p className="text-ink-muted text-xs">
                            {c.region ?? COUNTRY_NAMES[c.country] ?? c.country}
                            {c.since ? ` · since ${c.since}` : ''}
                          </p>
                          <div className="mt-1.5 flex flex-wrap items-center gap-1">
                            {c.at2025Meeting && (
                              <Badge variant="gold" className="text-[10px]">
                                2025 host
                              </Badge>
                            )}
                            <Badge
                              variant={c.status === 'active' ? 'amber' : 'muted'}
                              className="text-[10px]"
                            >
                              {c.status}
                            </Badge>
                          </div>
                        </div>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-navy-900 border-border border-t px-6 py-20">
          <div className="mx-auto max-w-3xl text-center">
            <p
              className="mb-2 text-xs font-semibold uppercase"
              style={{
                color: 'var(--color-gold-500)',
                letterSpacing: 'var(--tracking-eyebrow)',
                fontFamily: 'var(--font-sans)',
              }}
            >
              Bringing UPBI to a new city
            </p>
            <h2 className="font-display text-cream-50 text-balance text-3xl font-bold sm:text-4xl">
              Don&apos;t see your city?
            </h2>
            <p className="text-cream-200 mx-auto mt-4 max-w-xl text-base leading-relaxed">
              If you lead a city program, a university entrepreneurship
              center, or a community development organization that wants to
              host a UPBI cohort, let&apos;s talk.
            </p>
            <div className="mt-7">
              <Button asChild size="lg">
                <Link href={'/cities/bring-ignite-to-my-city' as Route}>
                  Bring Ignite to my city
                  <ArrowRight />
                </Link>
              </Button>
            </div>
            <p className="text-cream-300 mt-5 text-xs">
              Routes to {PARTNER_CITIES.length > 0 ? 'Dr. Morris directly.' : 'the program team.'}
            </p>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
