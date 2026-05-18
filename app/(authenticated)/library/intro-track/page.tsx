import type { Metadata } from 'next'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Sparkles, MessageCircle, BookOpen } from '@/components/ui/icons'
import {
  INTRO_VIDEOS,
  INTRO_CATEGORIES,
  videosByCategory,
  type IntroCategory,
} from '@/lib/data/intro-videos'

export const metadata: Metadata = {
  title: 'Intro track · Library',
  description:
    "Dr. Morris's 17-video lecture series on the entrepreneurial mindset.",
}

const ORDER: IntroCategory[] = ['dream', 'experience', 'mindset', 'journey']

export default function IntroTrackPage() {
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
          Library · Intro track
        </p>
        <h1 className="font-display text-navy-900 text-3xl font-bold sm:text-4xl">
          Understanding entrepreneurship.
        </h1>
        <div
          aria-hidden="true"
          className="bg-amber-500 mt-4 h-[3px] w-12 rounded-full"
        />
        <p className="text-ink-secondary mt-4 max-w-2xl text-base leading-relaxed">
          {INTRO_VIDEOS.length} short videos in four categories, recorded
          for first-time entrepreneurs in UPBI cohorts. Start anywhere — the
          videos are short, self-contained, and answer one question each.
        </p>
        <p className="text-ink-muted mt-3 text-xs">
          Video hosting pending GATE-08 (YouTube unlisted vs Mux).
          Placeholder players below until rehosting completes.
        </p>
      </header>

      <div className="space-y-10">
        {ORDER.map((cat) => {
          const meta = INTRO_CATEGORIES[cat]
          const videos = videosByCategory(cat)
          return (
            <section key={cat}>
              <div className="mb-5 flex items-baseline justify-between gap-3">
                <h2 className="font-display text-navy-900 text-2xl font-bold">
                  {meta.label}
                </h2>
                <p className="text-ink-muted text-xs">
                  {videos.length} videos
                </p>
              </div>
              <p className="text-ink-secondary mb-5 text-sm leading-relaxed">
                {meta.description}
              </p>
              <ul className="grid gap-4 sm:grid-cols-2">
                {videos.map((v) => (
                  <li key={v.number}>
                    <Card className="bg-cream-50 border-border h-full">
                      <CardContent className="space-y-3 p-5">
                        <div className="flex items-start justify-between gap-3">
                          <Badge variant="muted" className="text-[10px]">
                            Video {v.number}
                          </Badge>
                          {v.durationMin && (
                            <p className="text-ink-muted text-xs">
                              ~{v.durationMin} min
                            </p>
                          )}
                        </div>
                        <h3 className="font-display text-navy-900 text-lg font-bold leading-snug">
                          {v.title}
                        </h3>
                        {v.subtitle && (
                          <p className="text-ink-secondary text-sm leading-relaxed">
                            {v.subtitle}
                          </p>
                        )}
                        <div className="bg-navy-900 flex aspect-video items-center justify-center rounded-md">
                          <p className="text-cream-200 text-xs">
                            <Sparkles className="text-amber-500 mr-1 inline size-3" />
                            Player pending GATE-08
                          </p>
                        </div>
                        <div className="text-ink-muted flex items-center gap-2 text-xs">
                          <MessageCircle className="text-amber-700 size-3" />
                          <span>
                            Ask the Guide a follow-up after watching
                          </span>
                        </div>
                      </CardContent>
                    </Card>
                  </li>
                ))}
              </ul>
            </section>
          )
        })}
      </div>

      <Card className="bg-cream-50 border-border mt-10">
        <CardContent className="flex items-start gap-3 p-5">
          <BookOpen
            aria-hidden="true"
            className="text-amber-700 mt-0.5 size-5 shrink-0"
          />
          <div>
            <p className="text-ink text-sm font-semibold">
              Transcripts feed the Financial Guide.
            </p>
            <p className="text-ink-secondary mt-1 text-sm leading-relaxed">
              Once these 17 videos are transcribed, every line becomes part
              of the corpus the Guide cites. Phase 3 (Content Digitization)
              handles the transcription and chunking; the Guide arrives in
              Phase 5.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
