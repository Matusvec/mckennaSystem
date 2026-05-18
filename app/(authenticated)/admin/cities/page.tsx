import type { Metadata } from 'next'
import Link from 'next/link'
import type { Route } from 'next'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { PARTNER_CITIES, citiesByCountry } from '@/lib/data/cities'
import { ArrowRight, Globe } from '@/components/ui/icons'

export const metadata: Metadata = { title: 'Partner cities · Admin' }

const COUNTRY_NAMES: Record<string, string> = {
  US: 'United States',
  EC: 'Ecuador',
  NG: 'Nigeria',
  CO: 'Colombia',
  KE: 'Kenya',
}

export default function AdminCitiesPage() {
  const grouped = citiesByCountry()
  const countries = Object.keys(grouped).sort()
  const activeCount = PARTNER_CITIES.filter((c) => c.status === 'active').length
  const at2025 = PARTNER_CITIES.filter((c) => c.at2025Meeting).length

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-10">
      <header className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p
            className="text-ink-secondary mb-1 text-xs font-semibold uppercase"
            style={{
              letterSpacing: 'var(--tracking-eyebrow)',
              fontFamily: 'var(--font-sans)',
            }}
          >
            Admin · Partner cities
          </p>
          <h1 className="font-display text-navy-900 text-3xl font-bold sm:text-4xl">
            Partner cities.
          </h1>
          <p className="text-ink-secondary mt-2 text-sm">
            {PARTNER_CITIES.length} cities tracked · {activeCount} active ·{' '}
            {at2025} at the 2025 Annual Meeting.
          </p>
        </div>
        <Button disabled>+ Add city</Button>
      </header>

      <Card className="bg-amber-50 border-amber-200 mb-6">
        <CardContent className="p-4 text-sm leading-relaxed">
          <p className="text-ink">
            <span className="font-semibold">CRUD pending Phase 7.</span>{' '}
            This page reads from <code>lib/data/cities.ts</code> as a
            placeholder. The real source-of-truth is a Supabase{' '}
            <code>partner_cities</code> table that the inquiry form on{' '}
            <Link
              href={'/cities/bring-ignite-to-my-city' as Route}
              className="text-amber-700 hover:text-amber-800 font-semibold"
            >
              /cities/bring-ignite-to-my-city
            </Link>{' '}
            will write into once Phase 1 schema is live.
          </p>
        </CardContent>
      </Card>

      <div className="space-y-8">
        {countries.map((country) => (
          <section key={country}>
            <h2 className="font-display text-navy-900 mb-4 flex items-center gap-2 text-xl font-bold">
              <Globe className="text-amber-700 size-4" aria-hidden="true" />
              {COUNTRY_NAMES[country] ?? country}
              <span className="text-ink-muted text-sm font-normal">
                ({grouped[country].length})
              </span>
            </h2>
            <ul className="space-y-2">
              {grouped[country].map((c) => (
                <li
                  key={c.slug}
                  className="bg-cream-50 border-border flex items-center gap-4 rounded-md border p-4"
                >
                  <div className="bg-amber-100 text-amber-700 font-display flex size-10 shrink-0 items-center justify-center rounded-full text-sm font-bold">
                    {c.name.slice(0, 1)}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-ink text-sm font-semibold">
                      {c.name}
                    </p>
                    <p className="text-ink-muted text-xs">
                      {c.region}, {c.country}
                      {c.since ? ` · since ${c.since}` : ''}
                      {c.cadence ? ` · ${c.cadence}` : ''}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    {c.at2025Meeting && (
                      <Badge variant="gold" className="text-[10px]">
                        2025
                      </Badge>
                    )}
                    <Badge
                      variant={c.status === 'active' ? 'amber' : 'muted'}
                      className="text-[10px]"
                    >
                      {c.status}
                    </Badge>
                  </div>
                  <div className="flex gap-2">
                    <Button asChild variant="ghost" size="sm">
                      <Link href={`/cities/${c.slug}` as Route}>
                        View <ArrowRight className="size-3" />
                      </Link>
                    </Button>
                    <Button variant="outline" size="sm" disabled>
                      Edit
                    </Button>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  )
}
