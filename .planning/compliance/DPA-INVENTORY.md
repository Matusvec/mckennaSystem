# DPA / Sub-Processor Inventory

**Phase:** 0 (Pre-Track-A Gates)
**Closes:** GATE-07
**Created:** 2026-05-17
**Last updated:** 2026-05-17
**Maintainer:** Mason Vecera (IT, McKenna Center)
**Audience:** ND FERPA/IRB review; internal compliance reference
**Continuously updated:** This file is a living artifact. It is finalized for Phase 0
closure when all 5 vendors have at least "Initiated" or "Auto-applied" status; it is
revisited in Phase 10 (LAUNCH-08) for full execution status.

## Vendor Rows

| Vendor | Legal Entity | Purpose / Data Flow | DPA URL | Sub-Processor List | DPA Status | ND Review |
|--------|--------------|---------------------|---------|--------------------|------------|-----------|
| Anthropic | Anthropic, PBC | LLM inference for Financial Guide chatbot. Prompts contain free-text conversation content + opaque `participant_id` (bigint). NO name/email per COMP-07. | https://www.anthropic.com/legal/data-processing-addendum | https://trust.anthropic.com (in Trust Center) | Initiated (draft) — ZDR request drafted 2026-05-17, awaiting Mason's submission and human reply (see `.planning/phases/00-pre-track-a-gates/evidence/anthropic-zdr-confirmation-reply.md`). Status will flip to "Initiated" once a human reply is received. | Pending |
| OpenAI | OpenAI, L.L.C. | Embeddings (`text-embedding-3-small`, 1536d) for RAG over the professor's curriculum. Whisper (`whisper-1`) for lecture transcription. Embedded text is the professor's published curriculum content — no participant PII. | https://openai.com/policies/data-processing-addendum/ | Linked from DPA page | Standard DPA; auto-applies on account; signable by checkbox in OpenAI dashboard | Pending |
| Twilio | Twilio Inc. | SMS for international cohorts (Phase 9 / Track I). Data flow = participant phone numbers + outbound message text + inbound replies. Phone numbers are PII; FERPA-relevant for international participants enrolled in the program. | https://www.twilio.com/en-us/legal/data-protection-addendum | https://www.twilio.com/en-us/legal/sub-processors | Standard DPA; auto-applies on account creation | Pending |
| Resend | Plus Five Five, Inc. | Transactional email — magic links, milestone celebration notifications, DSAR delivery links, follow-up nudges, mentor-request notifications. Data flow = participant email address + message body. | https://resend.com/legal/dpa | Linked from DPA | Auto-applies on Terms acceptance; EU-US DPF certified | Pending |
| PostHog | PostHog Inc. | Product analytics + session recording. Configured with `maskAllInputs: true` and explicit blocklist of PII selectors per COMP-08. Data flow = anonymized event stream + session recordings with PII masked at the SDK layer. | https://posthog.com/dpa | https://posthog.com/subprocessors | Standard DPA; auto-applies on account | Pending |

## Column Definitions

**DPA Status values (vocabulary, so the column is unambiguous):**
- **Auto-applied** — DPA is part of the vendor's standard terms; we accepted it by using the service.
- **Initiated (draft)** — outreach drafted but not yet sent; awaiting Mason to submit.
- **Pending — submitted YYYY-MM-DD** — outreach sent; awaiting human reply.
- **Initiated** — outreach sent; vendor has confirmed receipt with a human reply.
- **Acknowledged** — vendor has assigned a representative or moved the request to their internal review queue.
- **Executed** — DPA (or ZDR addendum) signed; copy stored in ND legal repository.
- **N/A** — vendor has no DPA process (rare; flag for ND review).

**ND Review values:**
- `Pending` — not yet sent to ND compliance.
- `In Review` — sent; awaiting ND determination.
- `Approved` — ND compliance has signed off.
- `Blocked: <reason>` — ND has flagged a concern that must be resolved before launch.

## Notes

- This inventory is the canonical reference for vendor data flows during Phase 1 and beyond. Any new sub-processor introduced before launch (e.g., Vercel for hosting in Phase 8, monitoring vendor in Phase 10) must be added to this file before going live.
- **Phase 0 closure bar (per D-12):** file exists with all 5 vendor rows populated. Vendors do not need to be at "Executed" status — only Phase 10 (LAUNCH-08) requires that.
- **GATE-01 dependency:** The Anthropic row will update from "Initiated (draft)" to "Initiated" or "Acknowledged" once Mason submits the ZDR request and receives a human reply. See `.planning/phases/00-pre-track-a-gates/evidence/anthropic-zdr-confirmation-reply.md` for the placeholder and resume instructions.
- All vendor URLs verified live on 2026-05-17 (per RESEARCH.md). If a URL 404s when ND reviews, the vendor moved it; check their Privacy / Trust page.

## Quick-Reference: Vendor DPA + Sub-Processor URLs

| Vendor | DPA URL | Sub-Processor List URL |
|--------|---------|------------------------|
| Anthropic | https://www.anthropic.com/legal/data-processing-addendum | https://trust.anthropic.com |
| Anthropic (ZDR outreach) | https://www.anthropic.com/contact-sales | — |
| OpenAI | https://openai.com/policies/data-processing-addendum/ | https://openai.com/policies/subprocessors/ |
| Twilio | https://www.twilio.com/en-us/legal/data-protection-addendum | https://www.twilio.com/en-us/legal/sub-processors |
| Resend | https://resend.com/legal/dpa | https://resend.com/legal/privacy |
| PostHog | https://posthog.com/dpa | https://posthog.com/subprocessors |
