import type { Metadata } from 'next'
import { ProfitModelCalculator } from './profit-model-calculator'

export const metadata: Metadata = {
  title: 'Profit model · Tools',
  description:
    "A native rebuild of UPBI's Newton profit-model calculator. Model your revenue, costs, and breakeven on one screen.",
}

export default function ProfitModelPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-10">
      <header className="mb-8">
        <p
          className="text-ink-secondary mb-2 text-xs font-semibold uppercase"
          style={{
            letterSpacing: 'var(--tracking-eyebrow)',
            fontFamily: 'var(--font-sans)',
          }}
        >
          Tools · Profit model
        </p>
        <h1 className="font-display text-navy-900 text-3xl font-bold sm:text-4xl">
          What does your business actually need to clear?
        </h1>
        <div
          aria-hidden="true"
          className="bg-amber-500 mt-4 h-[3px] w-12 rounded-full"
        />
        <p className="text-ink-secondary mt-4 max-w-2xl text-base leading-relaxed">
          Type in your numbers. We&apos;ll show you the gross margin, the
          fixed-cost coverage point, and the units you need to sell each
          month to break even. Nothing is saved — this is a sketch pad.
        </p>
      </header>
      <ProfitModelCalculator />
    </div>
  )
}
