# ADR-0004: Lecture Video Hosting

**Status:** Proposed (open — pending Mason's decision after professor reply)
**Date:** 2026-05-17 (opened) / [YYYY-MM-DD when finalized]
**Deciders:** Mason Vecera (IT, McKenna Center); professor's reply determines outcome
**Phase:** 0 (Pre-Track-A Gates)
**Closes:** GATE-08
**Related:** D-13 (in `.planning/phases/00-pre-track-a-gates/00-CONTEXT.md`); GATE-06
professor outreach

## Context

Phase 3 (Track C, Content Digitization) needs to transcribe the professor's lecture
videos via OpenAI Whisper or Anthropic and chunk them into the RAG corpus. Phase 4
(Track D, Entrepreneur OS) needs to embed those videos on each step's detail page in
the entrepreneur dashboard. Before either track can start on videos, we need to know
where the master files live today.

Two scenarios exist:
- **Already on a hosted platform** (YouTube, Vimeo, Panopto, Notre Dame's video service,
  Loom, etc.) — we can wrap with `react-player` and start linking/transcribing without
  any re-upload work.
- **Loose files** on a drive, Dropbox, Box, or similar — we must choose a hosting
  platform and upload before either Phase 3 or Phase 4 can proceed.

The question is being asked in the professor outreach email that closes GATE-06 (see
`.planning/phases/00-pre-track-a-gates/evidence/professor-outreach-email-draft.md`).
This ADR documents both options as equally-valid pre-drafted paths. Mason finalizes
the Decision section after the professor replies.

## Options Considered

### Option A: Use existing hosted platform (if videos are already there)

**Description:** Wrap whatever platform the professor already uses — YouTube channel,
Vimeo, Panopto, Notre Dame's own video service, Loom, etc. — with `react-player`
(https://www.npmjs.com/package/react-player), a uniform component that accepts URLs
from virtually every major video host. No re-upload or migration required.

Per-step video URLs are stored in the `deliverable_steps` table (column added in Phase 3
or via an additive migration) and rendered by the step detail page in Phase 4.

**Trade-offs (Option A):**

Pros:
- Zero upload work; fastest possible path to Phase 3 transcription and Phase 4 embedding.
- Inherits the platform's reliability, CDN, and HLS transcoding.
- `react-player` handles URL normalization; switching platforms later is a one-line URL change.

Cons:
- We inherit the platform's constraints (e.g., YouTube suggestion bar visible after playback,
  thumbnail shows before play, no signed URLs unless using Mux or similar).
- If the platform removes or privatizes the videos, we lose access without warning.
  Mitigation: confirm backup copies exist during the content review session (GATE-06).
- If the platform is Notre Dame–internal (Panopto, mediaspace, etc.), the embed link may
  require ND authentication — which would break public/unauthenticated views of step pages.
  Needs verification before Phase 4.

---

### Option B: Loose files — upload to YouTube Unlisted as v1 default (Mux as upgrade path)

**Description:** If videos are loose files (not on any hosted platform), default to
**YouTube Unlisted** as the v1 host. Mason creates (or uses an existing) Notre Dame /
McKenna Center YouTube channel and uploads each lecture as an **unlisted** video:
link-only, not searchable, not on the channel's public page.

Embed via `react-player` (same component as Option A — switching between YouTube, Vimeo,
and Mux is a one-line URL change at the data layer).

**Upgrade path — Mux (https://mux.com):**
If YouTube Unlisted proves limiting — need private playlists, branded player without
YouTube watermarks or suggestion bars, detailed per-video engagement analytics, DRM,
or controlled captioning — upgrade to Mux at any point:
1. Upload master files to Mux.
2. Update the `deliverable_steps.video_url` rows to point at Mux playback URLs.
3. `react-player` continues to work; no application code changes needed.

**Trade-offs (Option B):**

Pros:
- Mason owns the full upload + privacy lifecycle; no dependency on an external account
  we don't control.
- YouTube Unlisted is free at any scale we'll reach in Phase 3 or Phase 4.
- Mux upgrade is well-defined and cheap to execute when/if needed.

Cons:
- Mason owns the upload step: ~1 hour per ~10 videos depending on file size and
  YouTube processing time.
- YouTube Unlisted videos can be unintentionally exposed if their URLs leak (search
  engines don't crawl them, but anyone with the URL can view them). At the small pilot
  audience size, this risk is acceptable. Mitigation: for sensitive content, embed via
  a signed server-side route that wraps the YouTube URL rather than exposing it directly
  in the client HTML.
- YouTube suggestion bar appears after playback; ND logo + the Ignite brand won't fill
  the player frame. Mux fixes this, but at cost.

**Mux cost model (for reference):**
- Encoding: ~$0.015/min of uploaded video
- Streaming: ~$0.04/hr of delivered playback
- At ~80 videos × ~30 min average = ~$36 encoding (one-time); streaming cost scales
  with audience size. At pilot scale (1 cohort, ~20 entrepreneurs), negligible.
  Mux is a reasonable upgrade when monthly streaming cost exceeds ~$20–30.

---

## Decision

TBD — open. Mason will resolve this after the professor's reply confirms the current
video location and acceptable visibility level.

> **How to finalize this ADR:**
> 1. Read the professor's reply (from the GATE-06 outreach email).
> 2. If videos are already on a hosted platform → select Option A; fill in the
>    platform name and channel/account URL above; delete this TBD block; update
>    **Status** to `Accepted` and **Date** to the finalization date.
> 3. If videos are loose files → select Option B; delete this TBD block; update
>    **Status** to `Accepted` and **Date** to the finalization date.
> 4. Commit the finalized ADR with `chore(gate-08): finalize ADR-0004 video hosting`.

## Consequences

**Shared (regardless of which option is chosen):**
- Phase 3 can begin transcription as soon as the source video URLs are known and
  accessible.
- Phase 4 step detail page uses a single embed pattern (`react-player`); switching
  hosts later is contained to a database URL update — no application code changes.
- The GATE-08 decision directly unblocks Track C and Track D planning.

**If Option A is chosen:**
- Zero re-upload work; fastest path to Phase 3 start.
- Need to verify the hosted platform's embed links work without ND authentication
  (especially if Panopto or a gated ND media service).
- Mason should confirm backup copies of master files during the GATE-06 content
  review session — platform-side removal is the primary risk.

**If Option B is chosen:**
- Mason owns the upload step (time estimate: 1 hr per 10 videos, rough rule of thumb).
- YouTube Unlisted is the v1 choice; Mux is the named upgrade path. No other hosting
  services need to be evaluated unless one of the following is true: (a) ND IT mandates
  a specific platform, (b) the professor already has a preferred platform, (c) budget
  covers Mux from day one (unlikely at pilot scale).
- Future Mux upgrade is a one-time data-migration task (no code change).

**Reversal cost (either option):**
- Switching hosts after Phase 4 launches: update video URLs in `deliverable_steps`;
  no application code changes. Estimated effort: 1–2 hours of data migration.
- Switching player library from `react-player` to something else: one-time refactor
  of the step detail page component in Phase 4. Estimated effort: half a day.

## Alternatives Considered

1. **Self-hosted video on Supabase Storage or Vercel.** Rejected: bandwidth costs scale
   poorly; no HLS transcoding or adaptive bitrate out of the box; YouTube and Mux both
   do this better at lower cost and without custom player work.

2. **Vimeo Pro/Plus.** Comparable to Mux on features; pricing is similar to slightly
   higher. If the McKenna Center or ND has an existing Vimeo subscription, this becomes
   Option A (already hosted). Otherwise, Mux is the preferred paid-upgrade path over
   Vimeo.

3. **Mux as v1 default (before knowing if videos are loose files).** Rejected: the
   corpus is small (~80 videos), the audience is small, and paying for Mux from day one
   is premature optimization. YouTube Unlisted achieves the same result at zero cost
   until there is a concrete reason to upgrade.

4. **Wait until Phase 3 to decide.** Rejected: Phase 3 cannot transcribe videos it
   cannot locate. GATE-08 must close (or at least be in flight) before Phase 3 planning
   finalizes the transcription pipeline.

## References

- `.planning/phases/00-pre-track-a-gates/00-CONTEXT.md` §decisions D-13
- `.planning/phases/00-pre-track-a-gates/00-RESEARCH.md` §"GATE-06/08: Professor Outreach"
- `.planning/phases/00-pre-track-a-gates/evidence/professor-outreach-email-draft.md`
- Plan 00-06 (`00-06-PLAN.md`) — task definitions and closure bars
- `PROJECT_PLAN.md` §"Track C — Content Digitization" and §"Track D — Entrepreneur OS"
- react-player: https://www.npmjs.com/package/react-player
- Mux: https://mux.com
- CONTENT-02 (Phase 3): lecture videos identified and transcribed
- DASH-05 (Phase 4): step detail page embeds video player
