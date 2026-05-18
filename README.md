# UPBI Ignite — Operating System

Replacing WordPress + Airtable with a single Next.js + Supabase application
for the UPBI Ignite entrepreneur incubator at Notre Dame's McKenna Center.

## Quickstart

```bash
pnpm install
pnpm dev        # http://localhost:3000
```

## Commands

| Command            | What it does                                  |
| ------------------ | --------------------------------------------- |
| `pnpm dev`         | Start Next.js development server (Turbopack)  |
| `pnpm build`       | Production build                              |
| `pnpm start`       | Serve the production build locally            |
| `pnpm lint`        | ESLint via `next lint`                        |
| `pnpm typecheck`   | TypeScript type-check without emitting        |
| `pnpm format`      | Prettier with Tailwind class sorting          |

## Environment variables

Copy `.env.local.example` to `.env.local` and fill in values:

```bash
cp .env.local.example .env.local
```

## Architecture decisions

**Tailwind v4 CSS-first config:** This project uses the Tailwind v4 CSS-first
approach. Design tokens (colors, fonts, spacing) are defined in
`app/globals.css` using the `@theme` directive rather than a
`tailwind.config.ts`. This keeps the design system co-located with CSS and
avoids a split-config mental model. The design-system task will expand the
`@theme` block with the full UPBI Ignite palette (ND navy, ND gold, amber,
warm cream) and typography scale.

**`lib/utils.ts` `cn()` helper:** Installed ahead of the shadcn/ui task so
components can import `cn` immediately. The pattern mirrors the shadcn/ui
convention exactly.

**`motion` package:** Using the `motion` package (v11+ rename of
`framer-motion`) as specified in project memory. Import from `motion/react`
for React-specific APIs.

## Key reference documents

- [`PROJECT_PLAN.md`](./PROJECT_PLAN.md) — master plan for all 10 tracks (A–J)
- [`.planning/PROJECT.md`](./.planning/PROJECT.md) — GSD project state and requirements
- [`migration_plan.md`](./migration_plan.md) — Airtable → Supabase migration (Track A)
- [`eightySteps.md`](./eightySteps.md) — the 80 Steps curriculum (Track C / RAG source)
