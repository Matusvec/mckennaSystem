'use client'

import * as React from 'react'
import Link from 'next/link'
import type { Route } from 'next'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { TrendingUp, MessageCircle, ArrowRight } from '@/components/ui/icons'

interface ModelInputs {
  price: number
  variableCost: number
  fixedCost: number
  unitsPerMonth: number
}

const DEFAULTS: ModelInputs = {
  price: 0,
  variableCost: 0,
  fixedCost: 0,
  unitsPerMonth: 0,
}

function fmtUSD(n: number): string {
  if (!isFinite(n)) return '—'
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(n)
}

function fmtPct(n: number): string {
  if (!isFinite(n)) return '—'
  return `${(n * 100).toFixed(1)}%`
}

function fmtUnits(n: number): string {
  if (!isFinite(n) || n < 0) return '—'
  return Math.ceil(n).toLocaleString()
}

export function ProfitModelCalculator() {
  const [inputs, setInputs] = React.useState<ModelInputs>(DEFAULTS)

  function setField(key: keyof ModelInputs, value: string) {
    const n = Number.parseFloat(value)
    setInputs((i) => ({ ...i, [key]: Number.isFinite(n) ? n : 0 }))
  }

  const contributionPerUnit = inputs.price - inputs.variableCost
  const grossMargin =
    inputs.price > 0 ? contributionPerUnit / inputs.price : NaN
  const breakevenUnits =
    contributionPerUnit > 0 ? inputs.fixedCost / contributionPerUnit : Infinity
  const monthlyRevenue = inputs.price * inputs.unitsPerMonth
  const monthlyVariable = inputs.variableCost * inputs.unitsPerMonth
  const monthlyContribution = contributionPerUnit * inputs.unitsPerMonth
  const monthlyProfit = monthlyContribution - inputs.fixedCost
  const profitable = monthlyProfit > 0 && Number.isFinite(monthlyProfit)
  const hasInputs =
    inputs.price > 0 ||
    inputs.variableCost > 0 ||
    inputs.fixedCost > 0 ||
    inputs.unitsPerMonth > 0

  return (
    <div className="grid gap-6 lg:grid-cols-5">
      <section className="lg:col-span-2">
        <Card>
          <CardContent className="space-y-5 p-6">
            <h2 className="font-display text-navy-900 text-lg font-bold">
              Your numbers.
            </h2>
            <p className="text-ink-muted text-xs leading-relaxed">
              Best guesses are fine. You can come back and tighten them once
              you&apos;ve been tracking for a month.
            </p>

            <div className="space-y-1.5">
              <Label htmlFor="price">Price per unit ($)</Label>
              <Input
                id="price"
                type="number"
                inputMode="decimal"
                min={0}
                step={0.01}
                value={inputs.price || ''}
                onChange={(e) => setField('price', e.target.value)}
                placeholder="What you charge"
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="variableCost">
                Variable cost per unit ($)
              </Label>
              <Input
                id="variableCost"
                type="number"
                inputMode="decimal"
                min={0}
                step={0.01}
                value={inputs.variableCost || ''}
                onChange={(e) => setField('variableCost', e.target.value)}
                placeholder="Materials, packaging, per-unit labor"
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="fixedCost">
                Fixed costs per month ($)
              </Label>
              <Input
                id="fixedCost"
                type="number"
                inputMode="decimal"
                min={0}
                step={1}
                value={inputs.fixedCost || ''}
                onChange={(e) => setField('fixedCost', e.target.value)}
                placeholder="Rent, salaries, insurance, software"
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="unitsPerMonth">Units sold per month</Label>
              <Input
                id="unitsPerMonth"
                type="number"
                inputMode="numeric"
                min={0}
                step={1}
                value={inputs.unitsPerMonth || ''}
                onChange={(e) => setField('unitsPerMonth', e.target.value)}
                placeholder="What you're selling today (or expect to)"
              />
            </div>

            <div className="border-border border-t pt-4">
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => setInputs(DEFAULTS)}
                disabled={!hasInputs}
              >
                Reset
              </Button>
            </div>
          </CardContent>
        </Card>
      </section>

      <section className="lg:col-span-3">
        <Card
          className={
            profitable
              ? 'border-amber-200 bg-amber-50/40'
              : 'bg-cream-50 border-border'
          }
        >
          <CardContent className="space-y-6 p-6">
            <div className="flex items-baseline justify-between gap-3">
              <h2 className="font-display text-navy-900 text-lg font-bold">
                What it means.
              </h2>
              {hasInputs && (
                <Badge
                  variant={profitable ? 'success' : 'muted'}
                  className="text-xs"
                >
                  {profitable
                    ? 'Profitable'
                    : monthlyContribution > 0
                      ? "Doesn't cover fixed costs yet"
                      : 'Need a higher margin'}
                </Badge>
              )}
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <Stat
                label="Gross margin"
                value={fmtPct(grossMargin)}
                hint="Contribution per unit ÷ price"
              />
              <Stat
                label="Contribution per unit"
                value={fmtUSD(contributionPerUnit)}
                hint="Price − variable cost"
              />
              <Stat
                label="Breakeven units / month"
                value={fmtUnits(breakevenUnits)}
                hint="Fixed cost ÷ contribution per unit"
              />
              <Stat
                label="Monthly profit at current pace"
                value={
                  Number.isFinite(monthlyProfit) ? fmtUSD(monthlyProfit) : '—'
                }
                hint={
                  Number.isFinite(monthlyProfit)
                    ? 'After variable + fixed costs'
                    : 'Need price > variable cost'
                }
                emphasized
              />
            </div>

            <div className="border-border space-y-2 border-t pt-5 text-sm">
              <h3 className="text-ink-secondary text-xs font-semibold uppercase tracking-wide">
                Monthly snapshot
              </h3>
              <Line
                label="Revenue"
                value={fmtUSD(monthlyRevenue)}
                tone="neutral"
              />
              <Line
                label="− Variable costs"
                value={fmtUSD(monthlyVariable)}
                tone="cost"
              />
              <Line
                label="= Contribution"
                value={fmtUSD(monthlyContribution)}
                tone="neutral"
              />
              <Line
                label="− Fixed costs"
                value={fmtUSD(inputs.fixedCost)}
                tone="cost"
              />
              <Line
                label="= Profit (or loss)"
                value={
                  Number.isFinite(monthlyProfit) ? fmtUSD(monthlyProfit) : '—'
                }
                tone={profitable ? 'good' : 'bad'}
                emphasized
              />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-navy-900 border-navy-800 mt-6 overflow-hidden">
          <CardContent className="grid gap-5 p-6 lg:grid-cols-3 lg:items-center">
            <div className="lg:col-span-2">
              <div className="flex items-center gap-2">
                <TrendingUp
                  aria-hidden="true"
                  className="text-amber-500 size-4"
                />
                <p
                  className="text-xs font-semibold uppercase tracking-wide"
                  style={{ color: 'var(--color-gold-500)' }}
                >
                  Want a real conversation about this?
                </p>
              </div>
              <h3 className="font-display text-cream-50 mt-2 text-lg font-bold">
                Ask the Guide what these numbers mean.
              </h3>
              <p className="text-cream-200 mt-2 text-sm leading-relaxed">
                The Guide can walk you through what to do when your
                gross margin is too thin, when your fixed costs are
                eating you, or when you should consider raising prices.
              </p>
            </div>
            <div className="flex lg:justify-end">
              <Button asChild>
                <Link href={'/guide' as Route}>
                  <MessageCircle />
                  Open the Guide
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>

        <p className="text-ink-muted mt-4 text-xs">
          Want a deeper walkthrough? Read{' '}
          <Link
            href={'/library/financial-literacy' as Route}
            className="text-amber-700 hover:text-amber-800 font-semibold"
          >
            the financial-literacy modules <ArrowRight className="inline size-3" />
          </Link>
        </p>
      </section>
    </div>
  )
}

function Stat({
  label,
  value,
  hint,
  emphasized,
}: {
  label: string
  value: string
  hint: string
  emphasized?: boolean
}) {
  return (
    <div
      className={
        emphasized
          ? 'border-amber-300 bg-amber-50 rounded-md border p-4'
          : 'bg-cream-100 border-border rounded-md border p-4'
      }
    >
      <p className="text-ink-secondary text-xs font-semibold uppercase tracking-wide">
        {label}
      </p>
      <p
        className="font-display text-navy-900 mt-2 text-2xl font-bold tabular-nums"
        style={{ letterSpacing: '-0.02em' }}
      >
        {value}
      </p>
      <p className="text-ink-muted mt-1 text-xs">{hint}</p>
    </div>
  )
}

function Line({
  label,
  value,
  tone,
  emphasized,
}: {
  label: string
  value: string
  tone: 'neutral' | 'cost' | 'good' | 'bad'
  emphasized?: boolean
}) {
  const valueClass =
    tone === 'good'
      ? 'text-amber-700'
      : tone === 'bad'
        ? 'text-red-600'
        : tone === 'cost'
          ? 'text-ink-secondary'
          : 'text-ink'
  return (
    <div className="flex items-center justify-between gap-3">
      <span
        className={
          emphasized
            ? 'text-ink text-sm font-semibold'
            : 'text-ink-secondary text-sm'
        }
      >
        {label}
      </span>
      <span
        className={`${valueClass} ${emphasized ? 'font-display text-lg font-bold' : 'text-sm font-semibold'} tabular-nums`}
      >
        {value}
      </span>
    </div>
  )
}
