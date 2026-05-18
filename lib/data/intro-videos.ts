/**
 * @file lib/data/intro-videos.ts
 *
 * The 17-video "Understanding Entrepreneurship" library — Dr. Morris's
 * recorded intro track. Sourced from igniteupbi.org `/understanding-entrepreneurship/`
 * where the videos are currently embedded as Google Drive links.
 *
 * Migration note: Track C / GATE-08 will resolve where these videos live
 * (YouTube unlisted vs Mux). For now, `videoUrl` is `undefined` — the UI
 * renders a placeholder. Update this file once the hosting decision is made.
 */

export interface IntroVideo {
  /** Sequential order within the library, 1–17. */
  number: number
  /** Title, verbatim from igniteupbi.org. */
  title: string
  /** Short subtitle / framing line, verbatim where available. */
  subtitle?: string
  /** Category — Dream / Experience / Mindset / Journey. */
  category: IntroCategory
  /** URL once re-hosted. Undefined while videos remain on Google Drive. */
  videoUrl?: string
  /** Approximate duration in minutes, when known. */
  durationMin?: number
}

export type IntroCategory = 'dream' | 'experience' | 'mindset' | 'journey'

export const INTRO_CATEGORIES: Record<
  IntroCategory,
  { label: string; description: string }
> = {
  dream: {
    label: 'The Entrepreneurial Dream',
    description:
      'Why you might be here at all — purpose, capital myths, the failure myth, where you are now.',
  },
  experience: {
    label: 'The Entrepreneurial Experience',
    description:
      'What it actually feels like — progress, unreasonableness, change, resistance.',
  },
  mindset: {
    label: 'The Entrepreneurial Mindset',
    description:
      'How successful entrepreneurs think — empowerment, identity, beliefs, the process.',
  },
  journey: {
    label: 'The Entrepreneurial Journey',
    description:
      'The shape of the road — the reality, the 80 steps, types of ventures.',
  },
}

export const INTRO_VIDEOS: IntroVideo[] = [
  // The Entrepreneurial Dream — 5 videos
  {
    number: 1,
    title: 'Why Are We Here?',
    subtitle: 'Understanding your entrepreneurial purpose',
    category: 'dream',
  },
  {
    number: 2,
    title: 'Stage of Business Now?',
    subtitle: 'Assess where you are in your journey',
    category: 'dream',
  },
  {
    number: 3,
    title: 'The Money Myth',
    subtitle: 'Breaking misconceptions about startup capital',
    category: 'dream',
  },
  {
    number: 4,
    title: 'Born vs Made Entrepreneur',
    subtitle: 'Can entrepreneurship be learned?',
    category: 'dream',
  },
  {
    number: 5,
    title: 'The Failure Myth',
    subtitle: 'Reframing failure as a stepping stone',
    category: 'dream',
  },

  // The Entrepreneurial Experience — 4 videos
  {
    number: 6,
    title: 'Progress & Unreasonableness',
    subtitle: 'The power of unconventional thinking',
    category: 'experience',
  },
  {
    number: 7,
    title: 'Essence of Entrepreneurship',
    subtitle: 'Core principles that drive success',
    category: 'experience',
  },
  {
    number: 8,
    title: 'Creating Change & Resistance',
    subtitle: 'Overcoming obstacles to innovation',
    category: 'experience',
  },
  {
    number: 9,
    title: 'A Good Time to Be an Entrepreneur',
    subtitle: 'Why now is your moment',
    category: 'experience',
  },

  // The Entrepreneurial Mindset — 4 videos
  {
    number: 10,
    title: 'Empowerment & Identity',
    subtitle: 'Building your entrepreneurial identity',
    category: 'mindset',
  },
  {
    number: 11,
    title: 'The Mindset',
    subtitle: 'Thinking like a successful entrepreneur',
    category: 'mindset',
  },
  {
    number: 12,
    title: 'Beliefs and Actions',
    subtitle: 'Aligning what you believe with what you do',
    category: 'mindset',
  },
  {
    number: 13,
    title: 'The Process',
    subtitle: 'A systematic approach to entrepreneurship',
    category: 'mindset',
  },

  // The Entrepreneurial Journey — 4 videos
  {
    number: 14,
    title: 'The Journey – The Reality',
    subtitle: 'What to really expect on your path',
    category: 'journey',
  },
  {
    number: 15,
    title: '80 Steps to Success',
    subtitle: 'Introduction to our proven framework',
    category: 'journey',
  },
  {
    number: 16,
    title: 'The Experience',
    subtitle: 'Living the entrepreneurial life',
    category: 'journey',
  },
  {
    number: 17,
    title: 'Types of Ventures',
    subtitle: 'Finding the right business model for you',
    category: 'journey',
  },
]

export function videosByCategory(category: IntroCategory): IntroVideo[] {
  return INTRO_VIDEOS.filter((v) => v.category === category)
}

export function getIntroVideo(n: number): IntroVideo | undefined {
  return INTRO_VIDEOS.find((v) => v.number === n)
}
