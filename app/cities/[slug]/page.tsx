import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import type { Route } from 'next'
import { SiteHeader } from '@/components/layout/site-header'
import { SiteFooter } from '@/components/layout/site-footer'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { PARTNER_CITIES, getCity } from '@/lib/data/cities'
import { ArrowRight, Globe, Award, Mail } from '@/components/ui/icons'

interface Params {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params
  const city = getCity(slug)
  if (!city) return { title: 'City not found' }
  return {
    title: `${city.name} — UPBI Ignite`,
    description: city.description,
  }
}

export function generateStaticParams() {
  return PARTNER_CITIES.map((c) => ({ slug: c.slug }))
}

export default async function CityPage({ params }: Params) {
  const { slug } = await params
  const city = getCity(slug)
  if (!city) notFound()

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
              Partner city
            </p>
            <h1
              className="font-display text-navy-900 text-balance font-bold"
              style={{
                fontSize: 'clamp(2.25rem, 5vw, 3.75rem)',
                lineHeight: '1.05',
                letterSpacing: '-0.02em',
              }}
            >
              {city.name}.
            </h1>
            <div
              aria-hidden="true"
              className="bg-amber-500 mt-6 h-[3px] w-12 rounded-full"
            />
            <div className="mt-6 flex flex-wrap items-center gap-2">
              <Badge variant="muted" className="text-xs">
                <Globe className="size-3" />
                {city.region ? `${city.region}, ` : ''}
                {city.country}
              </Badge>
              <Badge
                variant={city.status === 'active' ? 'amber' : 'muted'}
                className="text-xs"
              >
                {city.status}
              </Badge>
              {city.since && (
                <Badge variant="outline" className="text-xs">
                  Since {city.since}
                </Badge>
              )}
              {city.at2025Meeting && (
                <Badge variant="gold" className="text-xs">
                  <Award className="size-3" />
                  2025 Annual Meeting host
                </Badge>
              )}
            </div>
          </div>
        </header>

        <section className="px-6 py-16">
          <div className="mx-auto grid max-w-5xl gap-12 lg:grid-cols-5">
            <div className="lg:col-span-3">
              <h2 className="font-display text-navy-900 text-2xl font-bold">
                About the {city.name} cohort.
              </h2>
              <div
                aria-hidden="true"
                className="bg-amber-500 mt-4 h-[2px] w-10 rounded-full"
              />
              <div className="text-ink-secondary mt-6 space-y-4 text-base leading-relaxed">
                {city.description ? (
                  <p>{city.description}</p>
                ) : (
                  <p>
                    Cohort description pending. {city.name} is one of UPBI&apos;s
                    partner cities; the local coordinator runs cohorts on the
                    Stepwise Method with support from the McKenna Center.
                  </p>
                )}
                <p>
                  Like every UPBI cohort, the program in {city.name} runs the
                  full eight-week bootcamp, walks entrepreneurs through the
                  80 Steps to Sustainability over 10+ months, and pairs each
                  participant with a mentor matched on industry and stage.
                </p>
                {!city.coordinator && (
                  <p className="text-ink-muted text-sm italic">
                    Local coordinator details pending. Reach out to the
                    McKenna Center to be connected.
                  </p>
                )}
              </div>
            </div>
            <aside className="lg:col-span-2">
              <Card className="bg-cream-50 border-border">
                <CardContent className="space-y-5 p-6">
                  <div>
                    <p className="text-ink-secondary text-xs font-semibold uppercase tracking-wide">
                      Cadence
                    </p>
                    <p className="text-ink mt-1 text-sm">
                      {city.cadence === 'rolling'
                        ? 'Rolling enrollment'
                        : city.cadence === 'annual'
                          ? 'Annual cohort'
                          : city.cadence === 'biannual'
                            ? 'Two cohorts per year'
                            : 'Cadence varies — ask your coordinator'}
                    </p>
                  </div>
                  {city.coordinator && (
                    <div>
                      <p className="text-ink-secondary text-xs font-semibold uppercase tracking-wide">
                        Local coordinator
                      </p>
                      <p className="text-ink mt-1 text-sm">{city.coordinator}</p>
                    </div>
                  )}
                  <div>
                    <p className="text-ink-secondary text-xs font-semibold uppercase tracking-wide">
                      Status
                    </p>
                    <p className="text-ink mt-1 text-sm capitalize">
                      {city.status}
                    </p>
                  </div>
                  <div className="border-border border-t pt-5">
                    <Button asChild size="sm" className="w-full">
                      <Link href={'/apply' as Route}>
                        Apply to the {city.name} cohort
                        <ArrowRight />
                      </Link>
                    </Button>
                    <p className="text-ink-muted mt-3 text-xs">
                      Or{' '}
                      <a
                        href="mailto:mespino6@nd.edu"
                        className="text-amber-700 hover:text-amber-800 inline-flex items-center gap-1 font-semibold"
                      >
                        <Mail className="size-3" />
                        ask first
                      </a>
                      .
                    </p>
                  </div>
                </CardContent>
              </Card>
            </aside>
          </div>
        </section>

        <section className="bg-cream-50 border-border border-t px-6 py-16">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-ink-secondary text-sm">
              Explore other partner cities or learn what every UPBI cohort
              looks like.
            </p>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
              <Button asChild variant="outline">
                <Link href={'/cities' as Route}>← All partner cities</Link>
              </Button>
              <Button asChild>
                <Link href={'/about' as Route}>
                  How UPBI works <ArrowRight />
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
