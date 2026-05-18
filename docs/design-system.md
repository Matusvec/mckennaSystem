# UPBI Ignite — "Earned Authority" Design System

Visual reference for engineers and designers working on the UPBI Ignite Operating System.

The "Earned Authority" design language communicates institutional credibility without stiffness. It draws from Notre Dame's heritage (navy, gold) while keeping the entrepreneur experience warm and forward-moving (cream, amber). The aesthetic should feel like a handshake with a professor who has actually built things.

---

## Color Palette

### Cream — Backdrop Family

Warm paper-like surfaces. The page never feels clinical.

| Token | OKLCH | HEX | Usage |
|---|---|---|---|
| `cream-50` | `oklch(98.5% 0.008 80)` | `#FDFBF7` | Card and panel background |
| `cream-100` | `oklch(97.5% 0.012 80)` | `#FAF7F2` | **Page background** (default) |
| `cream-200` | `oklch(95% 0.016 78)` | `#F3EDE2` | Inset sections, code blocks |
| `cream-300` | `oklch(91% 0.022 76)` | `#E8DDCC` | Dividers, borders |
| `cream-400` | `oklch(86% 0.028 74)` | `#D9C9B0` | Strong borders, focus rings |

### ND Navy — Authority

Primary brand color. Used for headlines, primary buttons, nav, footers, and anything that needs to carry institutional weight.

| Token | OKLCH | HEX | Usage |
|---|---|---|---|
| `navy-950` | `oklch(18% 0.058 250)` | `#07152A` | Deepest — footer bg |
| `navy-900` | `oklch(22% 0.065 248)` | `#0C2340` | **ND official — primary brand** |
| `navy-800` | `oklch(28% 0.072 246)` | `#13325A` | Hover state on navy elements |
| `navy-700` | `oklch(34% 0.075 244)` | `#1A4070` | Active/pressed state |
| `navy-600` | `oklch(41% 0.072 242)` | `#235090` | Lighter navy accent |
| `navy-100` | `oklch(92% 0.018 250)` | `#DCE4F0` | Navy tint bg (info callouts) |
| `navy-50` | `oklch(96% 0.010 250)` | `#EFF3FA` | Very light navy tint |

**Do:** Use navy-900 for main headlines, primary buttons, nav bars, dark section backgrounds.
**Don't:** Use navy as a decorative accent — it's too heavy for that role. Don't use navy-600 for text on cream (contrast is marginal at small sizes).

### ND Gold — Ceremonial

Notre Dame's official gold. Reserved for milestone moments. Not a general UI color.

| Token | OKLCH | HEX | Usage |
|---|---|---|---|
| `gold-700` | `oklch(55% 0.14 82)` | `#A07800` | Text on light bg (better contrast) |
| `gold-600` | `oklch(62% 0.155 84)` | `#C99700` | **ND official gold** |
| `gold-500` | `oklch(70% 0.155 86)` | `#E0AC00` | Display / decorative |
| `gold-100` | `oklch(94% 0.04 86)` | `#F7F0D4` | Gold tint bg |
| `gold-50` | `oklch(97% 0.018 86)` | `#FBF8EC` | Lightest gold tint |

**Do:** Use gold for the "Notre Dame · McKenna Center" institutional eyebrow. Use gold for milestone completion badges (e.g., "80 Steps — Stage 1 Complete"). Use gold for graduation/cohort moments in email templates.
**Don't:** Use gold for primary CTAs, navigation links, progress bars, or any repeated UI element. The moment gold becomes common, it loses its weight. Never put gold text on cream — contrast fails at small sizes (use gold-700 at minimum, with large text only).

### Amber — Action

The kinetic color. Warm, accessible, energetic. Used wherever something can be clicked, progressed, or highlighted.

| Token | OKLCH | HEX | Usage |
|---|---|---|---|
| `amber-500` | `oklch(68% 0.185 60)` | `#E58E26` | **Primary CTA / accent** |
| `amber-600` | `oklch(60% 0.17 57)` | `#C97020` | CTA hover state |
| `amber-700` | `oklch(52% 0.155 54)` | `#A05200` | CTA active/pressed |
| `amber-300` | `oklch(81% 0.14 66)` | `#F2C37A` | Progress fill (lighter) |
| `amber-200` | `oklch(89% 0.08 72)` | `#F7DEB0` | Selection highlight |
| `amber-100` | `oklch(94% 0.04 76)` | `#FBF0D8` | Amber tint background |

**Do:** Use amber-500 for primary CTA buttons ("Get Started", "Save", "Next Step"), progress bars, active nav indicators, the decorative accent rule under hero headlines, and step completion checkmarks.
**Don't:** Use amber for destructive actions (use destructive-red instead). Don't pair amber-500 with gold-600 in the same element — they fight. Amber-500 with white foreground text passes WCAG AA (4.5:1 at regular weight).

### Text — Ink and Muted

| Token | OKLCH | HEX | Usage |
|---|---|---|---|
| `ink` | `oklch(15% 0.012 60)` | `#1A1A17` | Primary body text |
| `ink-secondary` | `oklch(35% 0.014 58)` | `#484440` | Secondary copy, descriptions |
| `muted` | `oklch(55% 0.016 70)` | `#7D7469` | Placeholders, captions, timestamps |

### Border

| Token | OKLCH | HEX | Usage |
|---|---|---|---|
| `border` | `oklch(88% 0.018 74)` | `#DDD3C4` | Default input/card borders |
| `border-subtle` | `oklch(93% 0.014 76)` | `#EDEAE3` | Section dividers |
| `border-strong` | `oklch(80% 0.024 72)` | `#C8BAA8` | Emphasis / focus ring |

### Semantic States

| Token | HEX | Notes |
|---|---|---|
| `success` | `#1A7A5A` | Blue-green to avoid amber overlap |
| `success-bg` | `#D6F0E6` | Tint background |
| `destructive` | `#B33620` | Terra-cotta red, warm-shifted |
| `destructive-bg` | `#FAEAE6` | Tint background |

---

## Typography

### Font Pairing

**Display (headings):** Fraunces — a variable optical-size serif with warmth and authority. Set with `font-display` utility class (wired to `--font-fraunces` from `next/font`).

**Body (copy, UI):** Plus Jakarta Sans — geometric humanist sans. Clean, modern, approachable. Set as the base font.

### Usage Rules

| Context | Font | Weight | Size | Tracking |
|---|---|---|---|---|
| Hero headline | Fraunces | 700 | `text-5xl`–`text-7xl` | `tracking-display` (-0.03em) |
| Section heading | Fraunces | 600 | `text-3xl`–`text-4xl` | `tracking-display-wide` (-0.01em) |
| Subheading / card title | Plus Jakarta Sans | 600 | `text-lg`–`text-2xl` | Default |
| Body copy | Plus Jakarta Sans | 400 | `text-base`–`text-lg` | Default |
| UI labels / buttons | Plus Jakarta Sans | 500–600 | `text-sm`–`text-base` | Default |
| Eyebrow / badge | Plus Jakarta Sans | 600 | `text-xs`–`text-sm` | `tracking-eyebrow` (0.1em) |
| Caption / timestamp | Plus Jakarta Sans | 400 | `text-xs`–`text-2xs` | Default |

**Do:** Use Fraunces for the emotional hook — the hero, section titles, milestone celebrations. Let it be the voice of authority.
**Don't:** Use Fraunces for body copy, button labels, data tables, or form inputs. More than 3 Fraunces instances per viewport dilutes its impact.

### Named Expert + Outcome Hero Pattern

The "Earned Authority" hero structure from the PROJECT_PLAN.md brief:

```
[small gold eyebrow: "Notre Dame · McKenna Center"]
[large Fraunces headline: "{Expert's credential} + {Outcome they deliver}"]
[amber rule: 3px tall, ~4rem wide, left-aligned under headline]
[Plus Jakarta body: one sentence on the promise]
[amber CTA button]
```

Example:
```
Notre Dame · McKenna Center
─────────────────────────────────────────
80 Steps to Building a Sustainable Business
━━━━ (amber underline rule)
The entrepreneur operating system built on a proven curriculum—
your personalized roadmap from idea to stable revenue.
[Start Your Journey →]
```

This pattern establishes the professor's credential before the pitch. It says "someone who has done this is showing you how."

---

## Shadows

Warm-tinted box-shadows with a subtle amber undertone. Avoids the cold blue tones common in generic systems.

| Token | CSS value | Usage |
|---|---|---|
| `shadow-warm-xs` | 1px 2px, 6% opacity | Chips, badges, tiny lifts |
| `shadow-warm-sm` | 1px 4px, 8% opacity | Inputs at rest |
| `shadow-warm-md` | 4px 12px, 10% opacity | Cards at rest |
| `shadow-warm-lg` | 10px 28px, 12% opacity | Feature cards, hovered cards |
| `shadow-warm-xl` | 20px 48px, 14% opacity | Modals, popovers |
| `shadow-navy-focus` | 0 0 0 3px navy/25% | Navy button focus ring |
| `shadow-amber-focus` | 0 0 0 3px amber/30% | Amber CTA focus ring |

---

## Radius

10px default gives cards a warm, approachable feel — not too corporate-sharp, not too "app bubbly."

| Token | Value | Usage |
|---|---|---|
| `radius-sm` | 6px | Chips, badges, small tags |
| `radius` | 10px | Default: cards, inputs, buttons |
| `radius-md` | 12px | Modals, sheet panels |
| `radius-lg` | 16px | Feature cards, onboarding panels |
| `radius-xl` | 24px | Hero sections, large image containers |
| `radius-full` | 9999px | Pill buttons, avatar rings |

---

## Animation

Motion should feel intentional and earned — not decorative or distracting. Entrepreneurs are busy; every animation should serve navigation or feedback.

| Token | Value | Usage |
|---|---|---|
| `ease-out-soft` | `cubic-bezier(0.22, 1, 0.36, 1)` | Default — page transitions, reveals |
| `ease-in-out-soft` | `cubic-bezier(0.45, 0, 0.55, 1)` | Accordion, collapse |
| `ease-spring` | `cubic-bezier(0.34, 1.56, 0.64, 1)` | Milestone badge pop, celebrations |
| `duration-fast` | 150ms | Hover state color changes |
| `duration-base` | 220ms | Default — most UI transitions |
| `duration-slow` | 350ms | Page slide-ins, modals |
| `duration-slower` | 500ms | Milestone celebrations only |

`prefers-reduced-motion` is handled in `globals.css` — all transitions collapse to `0.01ms` automatically. The `motion` library (used for richer animations) respects `useReducedMotion()` at the library level.

---

## Chart Colors

When rendering data visualizations (progress charts, cohort metrics, financial projections):

```ts
import { chart } from '@/lib/design/tokens'
// chart[0] = amber-500  — primary metric
// chart[1] = navy-700   — comparison series
// chart[2] = amber-300  — tertiary warm
// chart[3] = navy-600   — quaternary cool
// chart[4] = muted      — fifth / background
// chart[5] = gold-700   — milestone data only
```

Use gold only when a chart series represents a milestone or certification event. Never use gold for ordinary progress metrics.

---

## Non-Tailwind Usage

The TypeScript token file at `lib/design/tokens.ts` exports all values as typed constants for contexts where Tailwind classes aren't available.

```ts
import { colors, animation, typography } from '@/lib/design/tokens'

// Recharts
<Bar fill={colors.accent} />
<Line stroke={colors.navy} />

// Satori / OG images
style={{ fontFamily: typography.fontDisplay, color: colors.navy }}

// motion library keyframes
animate={{ backgroundColor: colors.accentSubtle }}
transition={{ ease: animation.easeOutSoft, duration: animation.durationBase / 1000 }}
```

---

## Quick Checklists

### New component
- [ ] Background: cream-100 (page) or cream-50 (surface) — never pure white unless explicitly raised
- [ ] Borders: `border-border` (`--color-border`) — warm, not gray
- [ ] Text: `text-foreground` for body, `text-muted-foreground` for secondary
- [ ] Radius: `rounded` (10px default) unless a specific context requires variation
- [ ] Focus: amber outline via `:focus-visible` in globals.css — don't override unless intentional

### Milestone / celebration moment
- [ ] Gold badge allowed (gold-600 background, navy foreground text)
- [ ] ease-spring animation (150–500ms)
- [ ] Fraunces headline for the achievement message
- [ ] Amber CTA for "Next Step"

### CTA button
- [ ] amber-500 background, white text — always
- [ ] Hover: amber-600
- [ ] Active/pressed: amber-700
- [ ] Focus: shadow-amber-focus ring
- [ ] Never: gold, navy, or cream for primary CTA

### Dark section (e.g., footer, nav)
- [ ] navy-900 or navy-950 background
- [ ] `navy-foreground` (`oklch(98% 0.004 80)`) for primary text
- [ ] amber-500 for links and accent elements
- [ ] gold-600 only for institutional logo lockup text
