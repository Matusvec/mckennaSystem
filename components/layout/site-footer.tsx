/**
 * @file components/layout/site-footer.tsx
 *
 * Public site footer — ND navy background, cream text.
 * Three columns: Quick Links, Resources, Notre Dame.
 * Copyright line with full institutional attribution.
 *
 * Dark section rules (design-system.md):
 *   - navy-900 or navy-950 background
 *   - navy-foreground (oklch 98% warm cream) for primary text
 *   - amber-500 for links and accents
 *   - gold-600 ONLY for the institutional logo lockup
 */

import * as React from 'react'
import Link from 'next/link'
import type { Route } from 'next'
import { BrandMark } from './brand-mark'
import { cn } from '@/lib/utils'

const QUICK_LINKS = [
  { label: 'Programs', href: '/programs' },
  { label: 'About', href: '/about' },
  { label: 'Mentors', href: '/mentors' },
  { label: 'Apply', href: '/apply' },
  { label: 'Sign in', href: '/login' },
] as const

const RESOURCES = [
  { label: '80 Steps Curriculum', href: '/programs' },
  { label: 'Financial Guide', href: '/guide' },
  { label: 'Workshop Calendar', href: '/workshops' },
  { label: 'Mentor Network', href: '/mentors' },
] as const

const ND_LINKS = [
  { label: 'Mendoza College of Business', href: 'https://mendoza.nd.edu', external: true },
  { label: 'McKenna Center', href: 'https://mckennacenter.nd.edu', external: true },
  { label: 'Notre Dame', href: 'https://nd.edu', external: true },
] as const

/** Shared footer link style — amber on navy. */
function FooterLink({
  href,
  external,
  children,
  className,
}: {
  href: string
  external?: boolean
  children: React.ReactNode
  className?: string
}) {
  const sharedClassName = cn(
    'text-sm font-sans leading-ui',
    'text-navy-foreground/70 hover:text-amber-400',
    'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500',
    'transition-colors duration-150 rounded-sm',
    className
  )

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={sharedClassName}
      >
        {children}
      </a>
    )
  }

  return (
    <Link href={href as Route} className={sharedClassName}>
      {children}
    </Link>
  )
}

/**
 * Public site footer. Server Component (no client state needed).
 */
function SiteFooter() {
  return (
    <footer
      className="bg-navy-900 text-navy-foreground"
      aria-label="Site footer"
    >
      <div className="mx-auto max-w-7xl px-6 py-16">
        {/* Top row — brand + columns */}
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand column */}
          <div className="lg:col-span-1">
            <BrandMark variant="light" />
            <p className="mt-4 text-sm leading-body text-navy-foreground/60 max-w-56">
              The entrepreneur operating system for UPBI — powered by the 80
              Steps to Sustainability curriculum.
            </p>
            <address className="not-italic mt-5 text-xs leading-relaxed text-navy-foreground/60">
              McKenna Center for Human
              <br />
              Development &amp; Global Business
              <br />
              4139 Jenkins Nanovic Halls
              <br />
              Notre Dame, IN 46556
            </address>
            <p className="mt-3 text-xs text-navy-foreground/60">
              <a
                href="mailto:mckennacenter@nd.edu"
                className="hover:text-amber-400"
              >
                mckennacenter@nd.edu
              </a>
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-eyebrow text-navy-foreground/50 mb-4">
              Quick Links
            </h3>
            <ul className="flex flex-col gap-2.5">
              {QUICK_LINKS.map(({ label, href }) => (
                <li key={href}>
                  <FooterLink href={href}>{label}</FooterLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-eyebrow text-navy-foreground/50 mb-4">
              Resources
            </h3>
            <ul className="flex flex-col gap-2.5">
              {RESOURCES.map(({ label, href }) => (
                <li key={href}>
                  <FooterLink href={href}>{label}</FooterLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Notre Dame */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-eyebrow text-navy-foreground/50 mb-4">
              Notre Dame
            </h3>
            <ul className="flex flex-col gap-2.5">
              {ND_LINKS.map(({ label, href, external }) => (
                <li key={href}>
                  <FooterLink href={href} external={external}>{label}</FooterLink>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="mt-12 border-t border-navy-800" />

        {/* Bottom row — copyright + legal links */}
        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-navy-foreground/50 leading-ui">
            &copy; 2026 Mendoza College of Business &mdash; McKenna Center for Human Development.
            All rights reserved.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <FooterLink href="/privacy" className="text-xs">
              Privacy Policy
            </FooterLink>
            <FooterLink href="/terms" className="text-xs">
              Terms of Use
            </FooterLink>
            <FooterLink href="/accessibility" className="text-xs">
              Accessibility Statement
            </FooterLink>
          </div>
        </div>
      </div>
    </footer>
  )
}

export { SiteFooter }
