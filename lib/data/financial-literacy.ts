/**
 * @file lib/data/financial-literacy.ts
 *
 * The 10-page Financial Literacy Module from igniteupbi.org. Each module is
 * a standalone read; together they cover the financial fundamentals an
 * Ignite entrepreneur needs end-to-end.
 *
 * Sourced from igniteupbi.org `/financial-literacy-home-page/` and child
 * pages. Body content will be ingested into the RAG corpus during Phase 3.
 */

export interface FinancialModule {
  /** URL slug under /library/financial-literacy/. */
  slug: string
  /** Reading order — modules are intentionally sequential. */
  number: number
  /** Title, verbatim where possible. */
  title: string
  /** Plain-language summary, written for entrepreneurs. */
  summary: string
  /** Approximate read length. */
  readMin: number
  /** Which 80-step numbers this module supports — backlinks. */
  relatedSteps?: number[]
}

export const FINANCIAL_MODULES: FinancialModule[] = [
  {
    slug: 'developing-your-financial-literacy',
    number: 1,
    title: 'Developing your Financial Literacy',
    summary:
      "Where to start if numbers haven't been your strong suit. The order this module goes in, and why financial literacy is the difference between a hobby and a business.",
    readMin: 6,
  },
  {
    slug: 'understanding-financial-terms-and-concepts',
    number: 2,
    title: 'Understanding Financial Terms and Concepts',
    summary:
      "Plain-language definitions for the words you'll hear from accountants, bankers, and investors. Revenue, profit, margin, cash flow, and the rest.",
    readMin: 8,
  },
  {
    slug: 'understanding-your-bookkeeping-basics',
    number: 3,
    title: 'Understanding your Bookkeeping Basics',
    summary:
      'The single habit most early-stage businesses skip and most failing ones regret. What to record, how often, and the cheapest tools that actually work.',
    readMin: 7,
    relatedSteps: [34, 35],
  },
  {
    slug: 'understanding-your-costs',
    number: 4,
    title: 'Understanding your Costs',
    summary:
      "Fixed vs variable, direct vs indirect, and the costs you'll forget about until they hit. How to build a cost map you can actually price against.",
    readMin: 9,
  },
  {
    slug: 'understanding-breakeven',
    number: 5,
    title: 'Understanding Breakeven',
    summary:
      'The single most useful number to know about your business. What it tells you, how to compute it, and the three decisions it should change.',
    readMin: 8,
    relatedSteps: [33],
  },
  {
    slug: 'understanding-your-profit-model',
    number: 6,
    title: 'Understanding your Profit Model',
    summary:
      'Why two businesses with the same revenue can have wildly different profit. The profit model framework Dr. Morris uses — and how to apply it to your business in an afternoon.',
    readMin: 10,
    relatedSteps: [33, 48],
  },
  {
    slug: 'understanding-financial-statements-and-the-income-statement',
    number: 7,
    title: 'Understanding Financial Statements and the Income Statement',
    summary:
      'What an income statement is, who reads it, and how to make one without an accountant. The format that bankers expect.',
    readMin: 9,
  },
  {
    slug: 'understanding-your-balance-sheet',
    number: 8,
    title: 'Understanding your Balance Sheet',
    summary:
      "What you own, what you owe, and what's left over. The snapshot view of your business, and the three ratios that matter.",
    readMin: 8,
  },
  {
    slug: 'understanding-the-cash-flow-statement',
    number: 9,
    title: 'Understanding the Cash Flow Statement',
    summary:
      "Profitable businesses run out of cash every day. This is why — and the statement that warns you before it happens.",
    readMin: 8,
  },
  {
    slug: 'understanding-loans-credit-terms-and-banks',
    number: 10,
    title: 'Understanding Loans, Credit Terms, and Banks',
    summary:
      'How to talk to a bank without getting taken advantage of. The terms that matter, the questions to ask, and the three ways most first-time founders get hurt.',
    readMin: 10,
  },
]

export function getFinancialModule(slug: string): FinancialModule | undefined {
  return FINANCIAL_MODULES.find((m) => m.slug === slug)
}
