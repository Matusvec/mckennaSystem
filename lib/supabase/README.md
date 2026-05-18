# lib/supabase

Supabase client layer for the UPBI Ignite app.

## Which client to use

| Context | Import | Notes |
|---------|--------|-------|
| Server Components | `createClient` from `./server` | Async — `await createClient()` |
| Server Actions | `createClient` from `./server` | Same as above |
| Route Handlers | `createClient` from `./server` | Same as above |
| Client Components (`'use client'`) | `createClient` from `./client` | Sync singleton |
| Middleware (`middleware.ts`) | `updateSession` from `./middleware` | Session refresh only |

## Auth helpers

```ts
import { getUser, requireUser, signOut } from '@/lib/supabase/auth'

// Returns User | null — use in pages where auth is optional
const user = await getUser()

// Returns User — redirects to /login if unauthenticated
const user = await requireUser()

// Server Action — signs out and redirects to /
await signOut()
```

## Why getUser(), not getSession()

`getUser()` validates the token against the Supabase Auth server on every call. `getSession()` only reads the local cookie, which can be stale or spoofed. Always use `getUser()` in server code.

## Types

`types.ts` contains a hand-written `Database` type skeleton sourced from the
SQL migrations in `supabase/migrations/`. It covers the most-queried tables.

Once a Supabase project is linked, replace it with generated types:

```bash
pnpm db:types
# runs: supabase gen types typescript --linked > lib/supabase/types.generated.ts
```

Then swap the import in `server.ts`, `client.ts`, and `middleware.ts` to point
at `./types.generated` instead of `./types`.

## Session refresh flow

```
Browser request
  → middleware.ts
    → lib/supabase/middleware.ts (updateSession)
      → createServerClient (reads cookie, calls getUser, refreshes token)
      → NextResponse with updated Set-Cookie
  → Server Component / Route Handler
    → lib/supabase/server.ts (createClient)
      → reads the freshly refreshed cookie
```

The middleware must run on every request that touches authenticated content.
The matcher in `middleware.ts` excludes static assets to keep the Edge bundle
invocations low.
