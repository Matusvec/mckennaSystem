'use client'

import * as React from 'react'
import Link from 'next/link'
import type { Route } from 'next'
import { motion, useReducedMotion } from 'motion/react'
import { Button } from '@/components/ui/button'
import { Award, ArrowRight } from '@/components/ui/icons'

interface MilestoneCelebrationProps {
  number: number
  title: string
  stageLabel: string
}

export function MilestoneCelebration({
  number,
  title,
  stageLabel,
}: MilestoneCelebrationProps) {
  const reduceMotion = useReducedMotion()
  // Stub user name — replaced with real participant name in Phase 4.
  const userName = '[Your name]'
  const today = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })

  return (
    <div className="bg-navy-900 fixed inset-0 z-50 flex items-center justify-center overflow-y-auto px-4 py-12">
      {!reduceMotion && (
        <>
          <Confetti />
          <GlowRing />
        </>
      )}
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: reduceMotion ? 0 : 0.6, ease: 'easeOut' }}
        className="relative mx-auto w-full max-w-2xl"
      >
        <div className="bg-cream-50 border-gold-300 relative overflow-hidden rounded-2xl border p-10 shadow-warm-xl sm:p-14">
          <div
            aria-hidden="true"
            className="bg-gold-100 absolute -right-20 -top-20 size-60 rounded-full blur-3xl"
          />
          <div
            aria-hidden="true"
            className="bg-amber-200 absolute -bottom-24 -left-16 size-48 rounded-full blur-3xl"
          />
          <div className="relative">
            <motion.div
              initial={{ rotate: -8, scale: 0.7, opacity: 0 }}
              animate={{ rotate: 0, scale: 1, opacity: 1 }}
              transition={{ delay: 0.2, duration: reduceMotion ? 0 : 0.5 }}
              className="bg-gold-100 border-gold-300 mb-6 flex size-16 items-center justify-center rounded-full border"
            >
              <Award
                aria-hidden="true"
                className="text-gold-700 size-8"
              />
            </motion.div>
            <p
              className="text-amber-700 mb-2 text-xs font-semibold uppercase"
              style={{
                letterSpacing: 'var(--tracking-eyebrow)',
                fontFamily: 'var(--font-sans)',
              }}
            >
              Milestone reached
            </p>
            <h1
              className="font-display text-navy-900 text-balance text-4xl font-bold sm:text-5xl"
              style={{ letterSpacing: '-0.02em', lineHeight: '1.05' }}
            >
              You did it.
            </h1>
            <p className="text-ink-secondary mt-5 text-base leading-relaxed sm:text-lg">
              You finished{' '}
              <span className="text-ink font-semibold">Step {number}</span>:{' '}
              <span className="text-ink font-semibold">{title}</span>.
              That&apos;s the {stageLabel} stage graduation. Take a breath.
            </p>

            <div className="border-gold-200 mt-10 border-y py-6 text-center">
              <p
                className="text-ink-secondary mb-1 text-xs font-semibold uppercase"
                style={{
                  letterSpacing: 'var(--tracking-eyebrow)',
                  fontFamily: 'var(--font-sans)',
                }}
              >
                Certificate of milestone
              </p>
              <p className="font-display text-navy-900 mt-3 text-2xl font-bold">
                {userName}
              </p>
              <p className="text-ink-secondary mt-2 text-sm">
                completed <span className="font-semibold">Step {number}</span>{' '}
                of the 80 Steps to Sustainability
              </p>
              <p className="text-ink-muted mt-3 text-xs">
                {today} · McKenna Center for Human Development · University of
                Notre Dame
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Button variant="ceremonial" disabled>
                <Award /> Download certificate
              </Button>
              <Button asChild>
                <Link href={'/dashboard' as Route}>
                  Back to dashboard
                  <ArrowRight />
                </Link>
              </Button>
            </div>
            <p className="text-ink-muted mt-6 text-center text-xs">
              Certificate generation (PDF) lands in Phase 4. Your coordinator
              has been notified.
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

interface ConfettiPiece {
  id: number
  x: number
  delay: number
  duration: number
  rotate: number
  size: number
  color: string
}

// Deterministic pseudo-random — keeps the visual feeling chaotic without
// tripping the React 19 purity rule that bans Math.random in render/effects.
function pseudo(seed: number, offset: number) {
  const x = Math.sin(seed * 9301 + offset * 49297) * 0.5 + 0.5
  return x - Math.floor(x)
}

const PIECES: ConfettiPiece[] = Array.from({ length: 32 }).map((_, i) => ({
  id: i,
  x: pseudo(i, 1) * 100,
  delay: pseudo(i, 2) * 0.4,
  duration: 2.5 + pseudo(i, 3) * 1.5,
  rotate: pseudo(i, 4) * 720 - 360,
  size: 6 + pseudo(i, 5) * 8,
  color: ['gold', 'amber', 'cream'][i % 3],
}))

function Confetti() {
  const pieces = PIECES
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-40 overflow-hidden"
    >
      {pieces.map((p) => (
        <motion.span
          key={p.id}
          initial={{ y: -40, opacity: 0, rotate: 0 }}
          animate={{ y: '110vh', opacity: [0, 1, 1, 0], rotate: p.rotate }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            ease: 'easeIn',
          }}
          style={{
            position: 'absolute',
            top: 0,
            left: `${p.x}%`,
            width: p.size,
            height: p.size * 0.4,
            background:
              p.color === 'gold'
                ? 'var(--color-gold-500)'
                : p.color === 'amber'
                  ? 'var(--color-amber-500)'
                  : 'var(--color-cream-200)',
            borderRadius: 2,
          }}
        />
      ))}
    </div>
  )
}

function GlowRing() {
  return (
    <motion.div
      aria-hidden="true"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
      className="pointer-events-none fixed inset-0 z-30"
      style={{
        background:
          'radial-gradient(circle at center, color-mix(in oklch, var(--color-gold-500) 12%, transparent) 0%, transparent 50%)',
      }}
    />
  )
}
