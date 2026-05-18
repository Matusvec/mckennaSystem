/**
 * UPBI Ignite — "Earned Authority" Design Tokens (TypeScript source of truth)
 *
 * This file mirrors the CSS @theme tokens in `app/globals.css` as typed
 * constants. Use these when CSS custom properties are not available:
 *   - Chart colors (Recharts / Victory / D3)
 *   - JS-driven animations (motion library keyframes)
 *   - Email templates (React Email, Resend)
 *   - Server-side OG image generation (Satori / @vercel/og)
 *   - PostHog event metadata
 *
 * Naming mirrors the CSS token names (drop the `--color-` / `--` prefix).
 * Values are HEX where possible for maximum tool compatibility; OKLCH
 * equivalents are noted in comments.
 *
 * DO NOT import this file in client components just to access colors —
 * use Tailwind utility classes instead. This file is for non-Tailwind contexts.
 */

// ============================================================
// Color: Cream backdrop family
// Warm cream ground — feels like quality paper, not clinical white.
// ============================================================

/** @group cream */
export const cream = {
  /** oklch(98.5% 0.008 80) — lightest surface / card bg */
  50: '#FDFBF7',
  /** oklch(97.5% 0.012 80) — page background (--color-background) */
  100: '#FAF7F2',
  /** oklch(95% 0.016 78) — card surface inset */
  200: '#F3EDE2',
  /** oklch(91% 0.022 76) — divider / inset bg */
  300: '#E8DDCC',
  /** oklch(86% 0.028 74) — stronger border */
  400: '#D9C9B0',
} as const

// ============================================================
// Color: ND Navy family
// Notre Dame official navy: #0C2340
// Authority, trust, institutional weight. Primary brand color.
// ============================================================

/** @group navy */
export const navy = {
  /** oklch(18% 0.058 250) — deepest navy */
  950: '#07152A',
  /** oklch(22% 0.065 248) — ND official navy (--color-navy) */
  900: '#0C2340',
  /** oklch(28% 0.072 246) — dark hover state */
  800: '#13325A',
  /** oklch(34% 0.075 244) — active/pressed state */
  700: '#1A4070',
  /** oklch(41% 0.072 242) — lighter accent use */
  600: '#235090',
  /** oklch(92% 0.018 250) — navy tint background */
  100: '#DCE4F0',
  /** oklch(96% 0.010 250) — very light navy tint */
  50: '#EFF3FA',
} as const

// ============================================================
// Color: ND Gold family
// Notre Dame official gold: #C99700
// CEREMONIAL ONLY — milestone badges, graduation moments, institutional
// emblems. NEVER use for primary CTAs, links, or general UI.
// ============================================================

/** @group gold */
export const gold = {
  /** oklch(55% 0.14 82) — dark gold, readable on cream */
  700: '#A07800',
  /** oklch(62% 0.155 84) — ND official gold (--color-gold) */
  600: '#C99700',
  /** oklch(70% 0.155 86) — brighter / display use */
  500: '#E0AC00',
  /** oklch(94% 0.04 86) — gold tint background */
  100: '#F7F0D4',
  /** oklch(97% 0.018 86) — lightest gold tint */
  50: '#FBF8EC',
} as const

// ============================================================
// Color: Amber accent family
// #E58E26 — warm, energetic, accessible on cream and white.
// Primary CTA color. Progress indicators, active states, highlights.
// ============================================================

/** @group amber */
export const amber = {
  /** oklch(30% 0.1 55) — deepest amber */
  950: '#3D1E00',
  /** oklch(38% 0.12 52) */
  900: '#5C2D00',
  /** oklch(52% 0.155 54) — accent hover/active */
  700: '#A05200',
  /** oklch(60% 0.17 57) — accent hover */
  600: '#C97020',
  /** oklch(68% 0.185 60) — brand amber / primary CTA (--color-accent) */
  500: '#E58E26',
  /** oklch(74% 0.175 63) — lighter CTA variant */
  400: '#ECA84A',
  /** oklch(81% 0.14 66) — warm highlight */
  300: '#F2C37A',
  /** oklch(89% 0.08 72) — selection / mark */
  200: '#F7DEB0',
  /** oklch(94% 0.04 76) — amber tint bg */
  100: '#FBF0D8',
  /** oklch(97.5% 0.018 78) — lightest amber tint */
  50: '#FDF8EE',
} as const

// ============================================================
// Color: Text — Ink and Muted
// ============================================================

/** @group text */
export const text = {
  /** oklch(15% 0.012 60) — primary body text, warm near-black */
  ink: '#1A1A17',
  /** oklch(35% 0.014 58) — secondary copy */
  inkSecondary: '#484440',
  /** oklch(55% 0.016 70) — placeholder, captions, muted labels */
  muted: '#7D7469',
  /** oklch(93% 0.014 74) — muted chip background */
  mutedBg: '#EDE7DE',
} as const

// ============================================================
// Color: Border
// ============================================================

/** @group border */
export const border = {
  /** oklch(88% 0.018 74) — default border */
  default: '#DDD3C4',
  /** oklch(93% 0.014 76) — very subtle dividers */
  subtle: '#EDEAE3',
  /** oklch(80% 0.024 72) — emphasis borders */
  strong: '#C8BAA8',
} as const

// ============================================================
// Color: Semantic states
// ============================================================

/** @group semantic */
export const semantic = {
  success: '#1A7A5A',
  successFg: '#ffffff',
  successBg: '#D6F0E6',
  successBorder: '#7ECFB3',

  destructive: '#B33620',
  destructiveFg: '#ffffff',
  destructiveBg: '#FAEAE6',
  destructiveBorder: '#E09484',
} as const

// ============================================================
// Radius
// ============================================================

/** @group radius */
export const radius = {
  sm: '0.375rem', // 6px — chips, badges
  default: '0.625rem', // 10px — cards, inputs
  md: '0.75rem', // 12px — modals, panels
  lg: '1rem', // 16px — feature cards
  xl: '1.5rem', // 24px — hero sections
  full: '9999px', // pill
} as const

// ============================================================
// Typography
// ============================================================

/** @group typography */
export const typography = {
  fontDisplay: 'var(--font-display)',
  fontSans: 'var(--font-sans)',
  fontMono: 'var(--font-mono)',

  /** Letter-spacing for display headings */
  trackingDisplay: '-0.03em',
  trackingDisplayWide: '-0.01em',
  trackingEyebrow: '0.1em',
  trackingCaps: '0.08em',

  /** Line heights */
  leadingDisplay: 1.05,
  leadingHeading: 1.2,
  leadingBody: 1.65,
  leadingUi: 1.4,
} as const

// ============================================================
// Animation
// ============================================================

/** @group animation */
export const animation = {
  easeOutSoft: 'cubic-bezier(0.22, 1, 0.36, 1)',
  easeInOutSoft: 'cubic-bezier(0.45, 0, 0.55, 1)',
  easeSpring: 'cubic-bezier(0.34, 1.56, 0.64, 1)',

  durationInstant: 80,
  durationFast: 150,
  durationBase: 220,
  durationSlow: 350,
  durationSlower: 500,
} as const

// ============================================================
// Chart palette — pre-built ordered list for data vis.
// Ordered by visual priority: amber first (primary metric),
// then navy, then supporting tones. Avoid gold (ceremonial).
// ============================================================

/**
 * Ordered color palette for chart series.
 * Use chart[0] for the primary metric, chart[1] for comparison, etc.
 * @group chart
 */
export const chart: readonly string[] = [
  amber[500], // primary metric — amber
  navy[700], // comparison — dark navy
  amber[300], // tertiary warm
  navy[600], // quaternary cool
  text.muted, // fifth / muted
  gold[700], // sixth — gold only when milestone data
] as const

// ============================================================
// Convenience: flat semantic map for common usage patterns
// ============================================================

/**
 * Flat map of the most-used semantic color values.
 * Suitable for passing directly into chart library `colors` props,
 * Satori OG image fill attributes, and email inline styles.
 *
 * @example
 * import { colors } from '@/lib/design/tokens'
 * // Recharts
 * <Bar fill={colors.accent} />
 * // Satori
 * style={{ color: colors.ink }}
 */
export const colors = {
  background: cream[100],
  surface: cream[50],
  inset: cream[200],

  navy: navy[900],
  navyHover: navy[800],
  navyForeground: '#FAF7F2',

  gold: gold[600],
  goldForeground: navy[900],

  accent: amber[500],
  accentHover: amber[600],
  accentForeground: '#ffffff',
  accentSubtle: amber[100],
  accentSubtleForeground: amber[700],

  ink: text.ink,
  inkSecondary: text.inkSecondary,
  muted: text.muted,

  border: border.default,
  borderSubtle: border.subtle,

  success: semantic.success,
  destructive: semantic.destructive,
} as const

// ============================================================
// Re-export everything as a single namespace for convenience
// ============================================================

/** Full design token namespace. Import specific groups for tree-shaking. */
export const tokens = {
  cream,
  navy,
  gold,
  amber,
  text,
  border,
  semantic,
  radius,
  typography,
  animation,
  chart,
  colors,
} as const

export type Tokens = typeof tokens
