'use client'

/**
 * @file components/layout/site-header.tsx
 *
 * Public/marketing site top navigation bar.
 *
 * Structure:
 *   Left  — BrandMark (Logo wordmark with ND gold eyebrow)
 *   Center — Nav links: Programs, About, Mentors
 *   Right  — Apply CTA (amber button), Sign in (ghost link)
 *   Mobile — hamburger opens a Sheet with the same nav items
 *
 * Sticky with a warm shadow that fades in on scroll (IntersectionObserver
 * on a sentinel div just below the header).
 *
 * Accessibility:
 *   - Skip link target: #main-content (set in root layout)
 *   - Nav landmark with aria-label
 *   - Mobile Sheet has proper DialogTitle for screen readers
 */

import * as React from 'react'
import Link from 'next/link'
import type { Route } from 'next'
import { BrandMark } from './brand-mark'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger, SheetClose } from '@/components/ui/sheet'
import { Separator } from '@/components/ui/separator'
import { Menu } from '@/components/ui/icons'
import { cn } from '@/lib/utils'

const NAV_LINKS = [
  { label: 'Programs', href: '/programs' as Route },
  { label: 'About', href: '/about' as Route },
  { label: 'Mentors', href: '/mentors' as Route },
] as const

/**
 * Public site header — sticky, scroll-shadow aware.
 * Rendered as a Client Component to support the scroll shadow behaviour.
 */
function SiteHeader() {
  const [scrolled, setScrolled] = React.useState(false)
  const [mobileOpen, setMobileOpen] = React.useState(false)
  const sentinelRef = React.useRef<HTMLDivElement>(null)

  React.useEffect(() => {
    const sentinel = sentinelRef.current
    if (!sentinel) return

    const observer = new IntersectionObserver(
      ([entry]) => setScrolled(!entry.isIntersecting),
      { threshold: 0 }
    )
    observer.observe(sentinel)
    return () => observer.disconnect()
  }, [])

  return (
    <>
      {/* Scroll sentinel — sits just below the header in the page flow */}
      <div ref={sentinelRef} aria-hidden="true" className="h-px" />

      <header
        className={cn(
          'fixed top-0 inset-x-0 z-40',
          'bg-surface/95 backdrop-blur-sm',
          'border-b border-border-subtle',
          'transition-shadow duration-200',
          scrolled && 'shadow-warm-sm',
        )}
      >
        <div className="mx-auto max-w-7xl px-6 h-16 flex items-center justify-between gap-6">
          {/* Brand */}
          <BrandMark />

          {/* Desktop nav */}
          <nav
            aria-label="Main navigation"
            className="hidden md:flex items-center gap-1"
          >
            {NAV_LINKS.map(({ label, href }) => (
              <Link
                key={href}
                href={href}
                className={cn(
                  'px-4 py-2 rounded text-sm font-semibold font-sans text-ink-secondary',
                  'hover:bg-cream-200 hover:text-ink',
                  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500',
                  'transition-colors duration-150',
                )}
              >
                {label}
              </Link>
            ))}
          </nav>

          {/* Desktop CTA row */}
          <div className="hidden md:flex items-center gap-3">
            <Link
              href="/login"
              className={cn(
                'px-4 py-2 rounded text-sm font-semibold font-sans text-ink-secondary',
                'hover:bg-cream-200 hover:text-ink',
                'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500',
                'transition-colors duration-150',
              )}
            >
              Sign in
            </Link>
            <Button asChild size="sm">
              <Link href={'/apply' as Route}>Apply</Link>
            </Button>
          </div>

          {/* Mobile hamburger */}
          <div className="md:hidden">
            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label="Open navigation menu"
                >
                  <Menu className="size-5" />
                </Button>
              </SheetTrigger>

              <SheetContent side="right">
                <SheetHeader>
                  <SheetTitle>
                    <BrandMark asLink={false} />
                  </SheetTitle>
                </SheetHeader>

                <Separator className="my-2" />

                <nav
                  aria-label="Mobile navigation"
                  className="flex flex-col gap-1 mt-4"
                >
                  {NAV_LINKS.map(({ label, href }) => (
                    <SheetClose asChild key={href}>
                      <Link
                        href={href}
                        className={cn(
                          'flex items-center px-3 py-2.5 rounded text-sm font-semibold text-ink',
                          'hover:bg-cream-200',
                          'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500',
                          'transition-colors duration-150',
                        )}
                      >
                        {label}
                      </Link>
                    </SheetClose>
                  ))}
                </nav>

                <Separator className="my-4" />

                <div className="flex flex-col gap-2">
                  <SheetClose asChild>
                    <Link
                      href="/login"
                      className={cn(
                        'flex items-center px-3 py-2.5 rounded text-sm font-semibold text-ink-secondary',
                        'hover:bg-cream-200 hover:text-ink',
                        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500',
                        'transition-colors duration-150',
                      )}
                    >
                      Sign in
                    </Link>
                  </SheetClose>
                  <SheetClose asChild>
                    <Button asChild className="w-full">
                      <Link href={'/apply' as Route}>Apply to the Program</Link>
                    </Button>
                  </SheetClose>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      {/* Spacer that matches header height so page content starts below */}
      <div className="h-16" aria-hidden="true" />
    </>
  )
}

export { SiteHeader }
