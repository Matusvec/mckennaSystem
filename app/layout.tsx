import type { Metadata } from 'next'
import { Fraunces, Plus_Jakarta_Sans } from 'next/font/google'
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
 * Root layout — wraps every route with fonts, metadata, and the global CSS.
 * Design-system providers (theme, toast, etc.) will be added here in later tasks.
 */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${fraunces.variable} ${plusJakartaSans.variable}`}>
      <body>{children}</body>
    </html>
  )
}
