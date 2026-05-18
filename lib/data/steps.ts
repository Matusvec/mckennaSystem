/**
 * @file lib/data/steps.ts
 *
 * Seed data for the 80 Steps to Sustainability curriculum.
 *
 * This module is the authoritative in-process source of truth until the
 * Supabase `deliverable_steps` table is live (Track A). The shape is
 * intentionally aligned with `DeliverableStepRow` in lib/supabase/types.ts
 * so that a future database-backed replacement is a drop-in swap.
 *
 * Source: eightySteps.md — titles and page refs are verbatim from that doc.
 * Milestone numbers: ROADMAP.md Phase 4 success criteria (28, 33, 48, 49, 58, 78).
 *
 * DO NOT paraphrase titles or renumber steps.
 * DO NOT mark a step as a milestone unless it appears in ROADMAP.md Phase 4.
 */

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export type Stage = 'planning' | 'launch' | 'stabilization'

/** Activity-type codes from the eightySteps.md key. Free-form for now. */
export type StepCategory = string

export interface Step {
  /** Step number 1–80, verbatim from the curriculum document. */
  number: number
  /** Step title, verbatim from eightySteps.md — never paraphrased. */
  title: string
  /** Curriculum stage this step belongs to. */
  stage: Stage
  /**
   * Activity type from the eightySteps.md Type column.
   * F=Financing, O=Operations, M=Marketing, A=Administrative,
   * P=Planning, S=Self-development. Some steps have composite types (e.g. "M & O").
   */
  category?: StepCategory
  /**
   * True for steps explicitly listed as milestones in ROADMAP.md Phase 4
   * success criteria: 28, 33, 48, 49, 58, 78.
   */
  isMilestone: boolean
  /**
   * Page reference from the eightySteps.md Page column.
   * Matches the professor's workbook page numbers.
   */
  workbookPage?: number
  /** Short description if the source document provides explanatory body text. Currently unused. */
  description?: string
}

// ---------------------------------------------------------------------------
// Stage metadata
// ---------------------------------------------------------------------------

/**
 * Metadata for each of the three curriculum stages.
 * Labels are taken from the stage headings in eightySteps.md.
 * Descriptions are light paraphrases of the document's stage framing.
 */
export const STAGES: Record<Stage, { label: string; range: [number, number]; description: string }> = {
  planning: {
    label: 'Planning',
    range: [1, 27],
    description:
      'Pre-launch groundwork: self-assessment, market research, business model design, financial planning, and securing initial funding.',
  },
  launch: {
    label: 'Launch',
    range: [28, 58],
    description:
      'Legal formation through first sale: registration, operations setup, bookkeeping, marketing launch, and building the first customer relationships.',
  },
  stabilization: {
    label: 'Stabilization',
    range: [59, 80],
    description:
      'Post-launch optimization: refining operations, deepening customer relationships, expanding offerings, and building financial resilience.',
  },
}

// ---------------------------------------------------------------------------
// Milestone step numbers (source: ROADMAP.md Phase 4 success criteria)
// ---------------------------------------------------------------------------

const MILESTONE_NUMBERS = new Set([28, 33, 48, 49, 58, 78])

// ---------------------------------------------------------------------------
// Step data — 80 entries, sorted ascending by number
// Titles and page refs are verbatim from eightySteps.md.
// Category codes match the Type column in that document.
// ---------------------------------------------------------------------------

export const STEPS: Step[] = [
  // Stage I: Planning Phase (steps 1–27)
  {
    number: 1,
    title: 'Attend an entrepreneurial training program or course',
    stage: 'planning',
    category: 'S',
    isMilestone: false,
    workbookPage: 2,
  },
  {
    number: 2,
    title: 'Assess your personal strengths and weaknesses when it comes to running a business, identify methods for addressing weaknesses',
    stage: 'planning',
    category: 'S',
    isMilestone: false,
    workbookPage: 5,
  },
  {
    number: 3,
    title: 'Get an entrepreneurial mentor (a successful entrepreneur)',
    stage: 'planning',
    category: 'S',
    isMilestone: false,
    workbookPage: 8,
  },
  {
    number: 4,
    title: 'Interview at least thirty potential customers and write up findings',
    stage: 'planning',
    category: 'P',
    isMilestone: false,
    workbookPage: 10,
  },
  {
    number: 5,
    title: 'Visit four competitor businesses and identify what they do well',
    stage: 'planning',
    category: 'P',
    isMilestone: false,
    workbookPage: 13,
  },
  {
    number: 6,
    title: 'Research best practices and the latest trends in your industry',
    stage: 'planning',
    category: 'P',
    isMilestone: false,
    workbookPage: 16,
  },
  {
    number: 7,
    title: 'Determine if this will be full-time or part-time initially, whether you will be keeping an existing job while starting the business, and hours per week you can commit',
    stage: 'planning',
    category: 'S',
    isMilestone: false,
    workbookPage: 18,
  },
  {
    number: 8,
    title: 'Determine whether you want to start a survival, lifestyle, managed growth or aggressive growth business and how this affects commitment and resource needs',
    stage: 'planning',
    category: 'P',
    isMilestone: false,
    workbookPage: 21,
  },
  {
    number: 9,
    title: 'Formulate a unique value proposition',
    stage: 'planning',
    category: 'P',
    isMilestone: false,
    workbookPage: 23,
  },
  {
    number: 10,
    title: 'Establish a brand name',
    stage: 'planning',
    category: 'M',
    isMilestone: false,
    workbookPage: 24,
  },
  {
    number: 11,
    title: 'Apply for a patent, copyright or trademark',
    stage: 'planning',
    category: 'P',
    isMilestone: false,
    workbookPage: 26,
  },
  {
    number: 12,
    title: 'Determine how many revenue drivers you will initially have & which will generate the most revenue',
    stage: 'planning',
    category: 'P',
    isMilestone: false,
    workbookPage: 30,
  },
  {
    number: 13,
    title: 'Estimate your first year start up, fixed and variable costs',
    stage: 'planning',
    category: 'F',
    isMilestone: false,
    workbookPage: 35,
  },
  {
    number: 14,
    title: 'Determine your pricing strategy and price points',
    stage: 'planning',
    category: 'M',
    isMilestone: false,
    workbookPage: 37,
  },
  {
    number: 15,
    title: 'Determine your profit margin per unit and your breakeven sales level',
    stage: 'planning',
    category: 'F',
    isMilestone: false,
    workbookPage: 40,
  },
  {
    number: 16,
    title: 'Understand your volume (hi, med, lo) and margin (hi, med, lo) relationship',
    stage: 'planning',
    category: 'P',
    isMilestone: false,
    workbookPage: 42,
  },
  {
    number: 17,
    title: 'Determine how much money you need to actually start the business and get to a positive cash flow',
    stage: 'planning',
    category: 'F',
    isMilestone: false,
    workbookPage: 44,
  },
  {
    number: 18,
    title: 'Determine how much income you need from the business, if any, to survive',
    stage: 'planning',
    category: 'S',
    isMilestone: false,
    workbookPage: 46,
  },
  {
    number: 19,
    title: 'Segment the market and identify priority target audiences',
    stage: 'planning',
    category: 'M',
    isMilestone: false,
    workbookPage: 47,
  },
  {
    number: 20,
    title: 'Determine whether to initially work from home or have premises — if you will have premises identify and prioritize locations',
    stage: 'planning',
    category: 'O',
    isMilestone: false,
    workbookPage: 49,
  },
  {
    number: 21,
    title: 'Determine if you will make online sales, sell in person, sell through retailers or middlemen, or sell through your own store (and % of sales through each)',
    stage: 'planning',
    category: 'M',
    isMilestone: false,
    workbookPage: 53,
  },
  {
    number: 22,
    title: 'Systematically identify and list out resources you have or that you can leverage from your network and your community',
    stage: 'planning',
    category: 'P',
    isMilestone: false,
    workbookPage: 55,
  },
  {
    number: 23,
    title: 'Identify sources of differentiation',
    stage: 'planning',
    category: 'M',
    isMilestone: false,
    workbookPage: 57,
  },
  {
    number: 24,
    title: 'Design operating model (step-by-step chart of how you make your product or deliver your service)',
    stage: 'planning',
    category: 'O',
    isMilestone: false,
    workbookPage: 59,
  },
  {
    number: 25,
    title: 'Put formal business model on paper',
    stage: 'planning',
    category: 'P',
    isMilestone: false,
    workbookPage: 62,
  },
  {
    number: 26,
    title: 'Completion of business plan',
    stage: 'planning',
    category: 'P',
    isMilestone: false,
    workbookPage: 65,
  },
  {
    number: 27,
    title: 'Make pitch for money to friends and family, banks or other investment sources or conduct a crowdfunding campaign',
    stage: 'planning',
    category: 'F',
    isMilestone: false,
    workbookPage: 68,
  },

  // Stage II: Launch Phase (steps 28–58)
  {
    number: 28,
    title: 'Register the business',
    stage: 'launch',
    category: 'O',
    isMilestone: true,
    workbookPage: 72,
  },
  {
    number: 29,
    title: 'Create an operating agreement',
    stage: 'launch',
    category: 'A',
    isMilestone: false,
    workbookPage: 76,
  },
  {
    number: 30,
    title: 'Obtain any required or relevant licenses or permits',
    stage: 'launch',
    category: 'A',
    isMilestone: false,
    workbookPage: 78,
  },
  {
    number: 31,
    title: 'Establish a board of advisors',
    stage: 'launch',
    category: 'A',
    isMilestone: false,
    workbookPage: 80,
  },
  {
    number: 32,
    title: 'Obtain business insurance',
    stage: 'launch',
    category: 'A',
    isMilestone: false,
    workbookPage: 82,
  },
  {
    number: 33,
    title: 'Get an Employer Identification Number (EIN)',
    stage: 'launch',
    category: 'A',
    isMilestone: true,
    workbookPage: 83,
  },
  {
    number: 34,
    title: 'Open business bank account',
    stage: 'launch',
    category: 'A',
    isMilestone: false,
    workbookPage: 84,
  },
  {
    number: 35,
    title: 'Create invoices and receipts',
    stage: 'launch',
    category: 'A',
    isMilestone: false,
    workbookPage: 86,
  },
  {
    number: 36,
    title: 'Establish system to collect and pay sales and other taxes',
    stage: 'launch',
    category: 'A',
    isMilestone: false,
    workbookPage: 90,
  },
  {
    number: 37,
    title: 'Establish system for accepting credit card and electronic payments',
    stage: 'launch',
    category: 'F',
    isMilestone: false,
    workbookPage: 91,
  },
  {
    number: 38,
    title: 'Sign lease or rental agreement if you are not working from home',
    stage: 'launch',
    category: 'O',
    isMilestone: false,
    workbookPage: 93,
  },
  {
    number: 39,
    title: 'Purchase, lease or leverage key equipment, tools, furnishings',
    stage: 'launch',
    category: 'O',
    isMilestone: false,
    workbookPage: 95,
  },
  {
    number: 40,
    title: 'Obtain signage',
    stage: 'launch',
    category: 'O',
    isMilestone: false,
    workbookPage: 96,
  },
  {
    number: 41,
    title: 'Prepare facility or site for operations',
    stage: 'launch',
    category: 'O',
    isMilestone: false,
    workbookPage: 98,
  },
  {
    number: 42,
    title: 'Create system to monitor daily management of cash payments',
    stage: 'launch',
    category: 'A',
    isMilestone: false,
    workbookPage: 99,
  },
  {
    number: 43,
    title: 'Create system to track revenues and expenses (including labor time)',
    stage: 'launch',
    category: 'A',
    isMilestone: false,
    workbookPage: 101,
  },
  {
    number: 44,
    title: 'Set up payroll system to pay yourself and any employees',
    stage: 'launch',
    category: 'A',
    isMilestone: false,
    workbookPage: 103,
  },
  {
    number: 45,
    title: 'Implement full bookkeeping system',
    stage: 'launch',
    category: 'A',
    isMilestone: false,
    workbookPage: 105,
  },
  {
    number: 46,
    title: 'Get business cards, letterhead',
    stage: 'launch',
    category: 'M',
    isMilestone: false,
    workbookPage: 110,
  },
  {
    number: 47,
    title: 'Create logo',
    stage: 'launch',
    category: 'M',
    isMilestone: false,
    workbookPage: 112,
  },
  {
    number: 48,
    title: 'Create and launch website',
    stage: 'launch',
    category: 'M',
    isMilestone: true,
    workbookPage: 114,
  },
  {
    number: 49,
    title: 'Create social media presence',
    stage: 'launch',
    category: 'M',
    isMilestone: true,
    workbookPage: 116,
  },
  {
    number: 50,
    title: 'Become active in community organizations and events',
    stage: 'launch',
    category: 'M',
    isMilestone: false,
    workbookPage: 122,
  },
  {
    number: 51,
    title: 'Develop and implement guerrilla marketing tactics',
    stage: 'launch',
    category: 'M',
    isMilestone: false,
    workbookPage: 124,
  },
  {
    number: 52,
    title: 'Identify sources of supply and acquire (and manage) inventory or needed materials',
    stage: 'launch',
    category: 'O',
    isMilestone: false,
    workbookPage: 127,
  },
  {
    number: 53,
    title: 'Do trial production or operating run and determine approach for ensuring quality and consistency',
    stage: 'launch',
    category: 'O',
    isMilestone: false,
    workbookPage: 130,
  },
  {
    number: 54,
    title: 'Establish system for delivery/shipping, decide whether customer is charged',
    stage: 'launch',
    category: 'O',
    isMilestone: false,
    workbookPage: 132,
  },
  {
    number: 55,
    title: 'Determine any family members or friends that will initially work in business, how much they will be paid, and hours per week they will work',
    stage: 'launch',
    category: 'O',
    isMilestone: false,
    workbookPage: 135,
  },
  {
    number: 56,
    title: 'Create job descriptions, employment contract, and hire first employee',
    stage: 'launch',
    category: 'O',
    isMilestone: false,
    workbookPage: 136,
  },
  {
    number: 57,
    title: 'Have grand opening',
    stage: 'launch',
    category: 'M',
    isMilestone: false,
    workbookPage: 144,
  },
  {
    number: 58,
    title: 'Make first sale by developing your sales pitch',
    stage: 'launch',
    category: 'M',
    isMilestone: true,
    workbookPage: 146,
  },

  // Stage III: Stabilization Phase (steps 59–80)
  {
    number: 59,
    title: 'Establish standard operating procedures',
    stage: 'stabilization',
    category: 'O',
    isMilestone: false,
    workbookPage: 152,
  },
  {
    number: 60,
    title: 'Set monthly sales targets',
    stage: 'stabilization',
    category: 'P',
    isMilestone: false,
    workbookPage: 154,
  },
  {
    number: 61,
    title: 'Create customer database for use in marketing/explore CRM options',
    stage: 'stabilization',
    category: 'M',
    isMilestone: false,
    workbookPage: 156,
  },
  {
    number: 62,
    title: 'Determine where you have cash flow shortages on monthly and seasonal basis, explore options to line of credit or other ways to fill cash flow gaps',
    stage: 'stabilization',
    category: 'F',
    isMilestone: false,
    workbookPage: 158,
  },
  {
    number: 63,
    title: 'Assess patterns in expenses and costs, identify where costs can be reduced',
    stage: 'stabilization',
    category: 'O',
    isMilestone: false,
    workbookPage: 160,
  },
  {
    number: 64,
    title: 'Determine patterns in sales (customers buying more, products/services selling more, products/services generating most profit)',
    stage: 'stabilization',
    category: 'M',
    isMilestone: false,
    workbookPage: 163,
  },
  {
    number: 65,
    title: 'Establish and implement survey or system for getting customer feedback',
    stage: 'stabilization',
    category: 'M',
    isMilestone: false,
    workbookPage: 165,
  },
  {
    number: 66,
    title: 'Refine customer segmentation and targeting approach',
    stage: 'stabilization',
    category: 'M',
    isMilestone: false,
    workbookPage: 168,
  },
  {
    number: 67,
    title: 'Establish loyalty program for repeat customers',
    stage: 'stabilization',
    category: 'M',
    isMilestone: false,
    workbookPage: 171,
  },
  {
    number: 68,
    title: 'Adjust product/service mix and inventory levels',
    stage: 'stabilization',
    category: 'O',
    isMilestone: false,
    workbookPage: 173,
  },
  {
    number: 69,
    title: 'Add new products or services',
    stage: 'stabilization',
    category: 'M & O',
    isMilestone: false,
    workbookPage: 175,
  },
  {
    number: 70,
    title: 'Assess adequacy of sources of supply, identify additional vendors, find ways to improve purchasing efficiencies',
    stage: 'stabilization',
    category: 'O',
    isMilestone: false,
    workbookPage: 177,
  },
  {
    number: 71,
    title: 'Hire additional employees',
    stage: 'stabilization',
    category: 'O',
    isMilestone: false,
    workbookPage: 179,
  },
  {
    number: 72,
    title: 'Learn from the customers you have attracted so far, adjust marketing accordingly',
    stage: 'stabilization',
    category: 'M',
    isMilestone: false,
    workbookPage: 184,
  },
  {
    number: 73,
    title: 'Continue to employ guerrilla marketing tactics but implement formal advertising media efforts',
    stage: 'stabilization',
    category: 'M',
    isMilestone: false,
    workbookPage: 187,
  },
  {
    number: 74,
    title: 'Adjust prices',
    stage: 'stabilization',
    category: 'M',
    isMilestone: false,
    workbookPage: 191,
  },
  {
    number: 75,
    title: 'Integration or improvement of better accounting software to track numbers and generate financial statements',
    stage: 'stabilization',
    category: 'A',
    isMilestone: false,
    workbookPage: 194,
  },
  {
    number: 76,
    title: 'Create human resource management guidelines and procedures',
    stage: 'stabilization',
    category: 'O',
    isMilestone: false,
    workbookPage: 197,
  },
  {
    number: 77,
    title: 'Create system for evaluating employees and providing feedback',
    stage: 'stabilization',
    category: 'O',
    isMilestone: false,
    workbookPage: 200,
  },
  {
    number: 78,
    title: 'Obtain woman-owned, minority-owned or veteran-owned certification',
    stage: 'stabilization',
    category: 'M',
    isMilestone: true,
    workbookPage: 203,
  },
  {
    number: 79,
    title: 'Apply for business credit card',
    stage: 'stabilization',
    category: 'F',
    isMilestone: false,
    workbookPage: 206,
  },
  {
    number: 80,
    title: 'Apply for bank financing to support enhanced operations',
    stage: 'stabilization',
    category: 'F',
    isMilestone: false,
    workbookPage: 209,
  },
]

// ---------------------------------------------------------------------------
// Derived exports
// ---------------------------------------------------------------------------

/**
 * Step numbers that are curriculum milestones, as listed in ROADMAP.md Phase 4
 * success criteria: completing these steps triggers acknowledgment screens and
 * coordinator notifications.
 */
export const MILESTONES: number[] = STEPS.filter((s) => s.isMilestone).map((s) => s.number)

// ---------------------------------------------------------------------------
// Helper functions
// ---------------------------------------------------------------------------

/**
 * Look up a single step by its number (1–80).
 * Returns undefined if the number is out of range.
 */
export function getStep(n: number): Step | undefined {
  return STEPS.find((s) => s.number === n)
}

/**
 * Return all steps belonging to a given stage, in ascending order.
 */
export function stepsByStage(stage: Stage): Step[] {
  return STEPS.filter((s) => s.stage === stage)
}

/**
 * Return a count of steps per stage.
 * The three counts always sum to 80.
 */
export function stepCountByStage(): Record<Stage, number> {
  return {
    planning: stepsByStage('planning').length,
    launch: stepsByStage('launch').length,
    stabilization: stepsByStage('stabilization').length,
  }
}

/**
 * Return true if the given step number is a curriculum milestone.
 */
export function isMilestone(n: number): boolean {
  return MILESTONE_NUMBERS.has(n)
}

// ---------------------------------------------------------------------------
// Topic — the 9 categories from igniteupbi.org navigation
// ---------------------------------------------------------------------------

/**
 * The 9 topic categories mirror the navigation on igniteupbi.org. They are
 * a secondary axis to the 3-stage Stage taxonomy: a step has exactly one
 * stage AND exactly one topic. Browsing by topic is how a returning user
 * who already knows what they need ("I need to read about pricing") finds
 * the right step quickly.
 */
export type Topic =
  | 'entrepreneurship'
  | 'planning_strategy'
  | 'operations'
  | 'marketing'
  | 'financials'
  | 'people'
  | 'legal'
  | 'technology'
  | 'leadership'

export const TOPICS: Record<Topic, { label: string; description: string }> = {
  entrepreneurship: {
    label: 'Entrepreneurship',
    description: 'Mindset, identity, and the fundamentals of why this works.',
  },
  planning_strategy: {
    label: 'Planning & Strategy',
    description: 'Vision, business model, opportunity, plan.',
  },
  operations: {
    label: 'Operations',
    description: 'Producing, supplying, and delivering reliably.',
  },
  marketing: {
    label: 'Marketing & Sales',
    description: 'Customers, channels, pricing, promotion.',
  },
  financials: {
    label: 'Financials',
    description: 'Bookkeeping, cash flow, capital, profit model.',
  },
  people: {
    label: 'People & HR',
    description: 'Hiring, managing, paying, leading employees.',
  },
  legal: {
    label: 'Legal & Compliance',
    description: 'Registration, contracts, IP, insurance, licenses.',
  },
  technology: {
    label: 'Technology',
    description: 'AI tools, payment platforms, software, cybersecurity.',
  },
  leadership: {
    label: 'Leadership',
    description: 'Growing yourself as your business grows.',
  },
}

/**
 * Manual overrides where the activity-type code doesn't carry the right
 * topic on its own. Keep this small and intentional — when in doubt, let
 * the default derivation handle it.
 */
const TOPIC_OVERRIDES: Record<number, Topic> = {
  3: 'entrepreneurship', // get a mentor
  4: 'marketing', // interview customers
  6: 'legal', // register business
  19: 'technology', // AI in your business (typical placement)
  56: 'people', // hire first employee (milestone-adjacent)
  57: 'people',
  58: 'people',
  60: 'people',
  69: 'people', // M & O step that's really about team
  77: 'leadership',
  78: 'leadership', // milestone — mature leadership
  79: 'leadership',
  80: 'leadership',
}

const CATEGORY_TO_TOPIC: Record<string, Topic> = {
  S: 'entrepreneurship',
  P: 'planning_strategy',
  F: 'financials',
  O: 'operations',
  M: 'marketing',
  A: 'legal',
  'M & O': 'marketing',
}

/**
 * Derive the topic for a step. Uses explicit overrides first, then maps
 * from the activity-type category code. Returns 'entrepreneurship' as a
 * default for any step whose category is missing or unrecognised.
 */
export function getTopic(n: number): Topic {
  if (TOPIC_OVERRIDES[n]) return TOPIC_OVERRIDES[n]
  const step = STEPS[n - 1]
  if (!step?.category) return 'entrepreneurship'
  return CATEGORY_TO_TOPIC[step.category] ?? 'entrepreneurship'
}

/**
 * Return all steps belonging to a given topic, in ascending step order.
 */
export function stepsByTopic(topic: Topic): Step[] {
  return STEPS.filter((s) => getTopic(s.number) === topic)
}

/**
 * Return a count of steps per topic. The nine counts sum to 80.
 */
export function stepCountByTopic(): Record<Topic, number> {
  const counts: Record<Topic, number> = {
    entrepreneurship: 0,
    planning_strategy: 0,
    operations: 0,
    marketing: 0,
    financials: 0,
    people: 0,
    legal: 0,
    technology: 0,
    leadership: 0,
  }
  for (const s of STEPS) counts[getTopic(s.number)] += 1
  return counts
}
