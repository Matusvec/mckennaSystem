/**
 * @file lib/data/cities.ts
 *
 * Partner-city directory.
 *
 * Seeded from upbi.org `/upbi-description-{city}/` page slugs (most of those
 * pages 404 on the live site, but the slugs reveal the program's known
 * presence) plus the 2025 Annual Meeting recap (31 partner cities, Atlanta).
 *
 * SOURCE-OF-TRUTH NOTE: This file is a manually curated stub. The real
 * directory should live in a Supabase `partner_cities` table managed by
 * `/admin/cities`. Once that lands, this file becomes a fallback.
 *
 * "60 cities worldwide" (igniteupbi.org claim) vs "31 partner cities"
 * (upbi.org 2025 meeting) is unreconciled — see Decision D-A in
 * SITE-UPDATE-PLAN.md.
 */

export type CohortCadence = 'rolling' | 'annual' | 'biannual' | 'unknown'

export interface PartnerCity {
  /** URL slug — lowercase, hyphenated. */
  slug: string
  /** Display name. */
  name: string
  /** ISO 3166-1 alpha-2 country code. */
  country: string
  /** State / region, where applicable. */
  region?: string
  /**
   * 'active' = currently running a cohort.
   * 'alumni' = previously hosted a cohort but not currently active.
   * 'inquiry' = expressed interest, not yet running.
   */
  status: 'active' | 'alumni' | 'inquiry'
  /** First year UPBI launched in this city. */
  since?: number
  /** Approximate cohort cadence — how often a new cohort starts. */
  cadence?: CohortCadence
  /** Local coordinator email (private; not rendered publicly). */
  coordinatorEmail?: string
  /** Local coordinator display name. */
  coordinator?: string
  /** Short prose description of the local program. */
  description?: string
  /** Was this city present at the May 2025 annual meeting? */
  at2025Meeting?: boolean
}

/**
 * Known partner cities. The slug list seeded from the 7 city pages on
 * upbi.org (`/upbi-description-{city}/`); the entries are placeholders
 * waiting for real data from Mason / the McKenna Center.
 */
export const PARTNER_CITIES: PartnerCity[] = [
  {
    slug: 'south-bend',
    name: 'South Bend',
    region: 'IN',
    country: 'US',
    status: 'active',
    since: 2018,
    cadence: 'biannual',
    description:
      'The original UPBI cohort, run jointly with the McKenna Center on the Notre Dame campus. Anchors the South Bend Entrepreneurship and Adversity Program (SBEAP).',
  },
  {
    slug: 'atlanta',
    name: 'Atlanta',
    region: 'GA',
    country: 'US',
    status: 'active',
    at2025Meeting: true,
    description:
      'Host of the 2025 UPBI Partners Annual Meeting, where 31 partner cities gathered.',
  },
  {
    slug: 'baton-rouge',
    name: 'Baton Rouge',
    region: 'LA',
    country: 'US',
    status: 'active',
  },
  {
    slug: 'cleveland',
    name: 'Cleveland',
    region: 'OH',
    country: 'US',
    status: 'active',
  },
  {
    slug: 'gainesville',
    name: 'Gainesville',
    region: 'FL',
    country: 'US',
    status: 'active',
  },
  {
    slug: 'lafayette',
    name: 'Lafayette',
    region: 'LA',
    country: 'US',
    status: 'active',
  },
  {
    slug: 'los-angeles',
    name: 'Los Angeles',
    region: 'CA',
    country: 'US',
    status: 'active',
  },
  {
    slug: 'milwaukee',
    name: 'Milwaukee',
    region: 'WI',
    country: 'US',
    status: 'active',
  },
  {
    slug: 'san-diego',
    name: 'San Diego',
    region: 'CA',
    country: 'US',
    status: 'active',
  },
]

export const CITY_COUNT_AT_2025_MEETING = 31

/**
 * Number used in marketing copy. Verify with Mason before changing — the
 * 60 figure on igniteupbi.org and the 31 figure on upbi.org may mean
 * different things ("ever-participated" vs "actively-running").
 */
export const PUBLIC_CITY_COUNT_LABEL = '31+ partner cities'

export function getCity(slug: string): PartnerCity | undefined {
  return PARTNER_CITIES.find((c) => c.slug === slug)
}

export function activeCities(): PartnerCity[] {
  return PARTNER_CITIES.filter((c) => c.status === 'active')
}

export function citiesByCountry(): Record<string, PartnerCity[]> {
  const byCountry: Record<string, PartnerCity[]> = {}
  for (const c of PARTNER_CITIES) {
    byCountry[c.country] ??= []
    byCountry[c.country].push(c)
  }
  return byCountry
}
