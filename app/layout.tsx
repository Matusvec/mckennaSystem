import type { Metadata } from 'next'
import { Fraunces, Plus_Jakarta_Sans } from 'next/font/google'
import { Toaster } from '@/components/ui/sonner'
import './globals.css'

/**
 * Fraunces — display serif used for headlines and the brand wordmark.
 * Optical sizing and variable font axes are enabled.
 */
const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-fraunces',
  display: 'swap',
  axes: ['SOFT', 'WONK', 'opsz'],
})

/**
 * Plus Jakarta Sans — primary sans-serif for body copy, UI labels, and data.
 */
const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-plus-jakarta-sans',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'UPBI Ignite',
    template: '%s | UPBI Ignite',
  },
  description:
    'The entrepreneur operating system for UPBI Ignite — powered by the 80 Steps to Sustainability curriculum.',
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL ?? 'http://localhost:3000'),
}

/**
 * Root layout — wraps every route with fonts, metadata, global CSS,
 * site-wide toast provider, and accessibility skip link.
 */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${fraunces.variable} ${plusJakartaSans.variable}`}>
      <body className="bg-cream-100 text-ink antialiased">
        {/* Accessibility skip link — visible on keyboard focus, hidden otherwise */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[9999] focus:rounded focus:bg-amber-500 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white focus:shadow-warm-md focus:outline-none"
        >
          Skip to main content
        </a>

        {children}

        {/* Site-wide toast notifications (sonner) */}
        <Toaster />
      </body>
    </html>
  )
}
