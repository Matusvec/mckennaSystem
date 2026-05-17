# Feature Landscape

**Domain:** Entrepreneur incubator operating system (curriculum platform + AI coach + coordinator CRM + public marketing site)
**Project:** UPBI Ignite Operating System Rebuild
**Researched:** 2026-05-17
**Research mode:** Gap analysis — what does PROJECT_PLAN.md NOT cover that best-in-class equivalents have?

---

## Scope Note

PROJECT_PLAN.md §3 and §7 define 5 pillars and 10 tracks (A–J). This document does NOT re-research what's already specified. It surfaces features that are **missing, underspecified, or worth elaborating** before the roadmapper carves phases. Each entry flags which track it feeds and which user types benefit.

---

## Table Stakes

Features users expect. Missing = product feels broken or unsafe.

| Feature | Why Expected | Complexity | Track | User Types | In Plan? |
|---------|--------------|------------|-------|------------|----------|
| **Conversation history sidebar** | ChatGPT, Claude, Gemini — every AI product shows a sidebar of past sessions | S | E | Entrepreneur | Partial (E1 says "message history" but scoped to one session, not cross-session navigation) |
| **In-app notification bell** | Every dashboard product has a notification center; absence feels unfinished | M | D | Entrepreneur, Coordinator | No — plan mentions milestone emails but no in-app notification surface |
| **Email notification preferences** | Users must be able to opt out of specific email types (milestone, digest, nudge) without leaving the app | S | D/F | All | No |
| **Session timeout + idle warning** | FERPA requires protecting PII at rest; auto-logout with a "you will be logged out in 60s" warning is expected | S | A | All | No (FERPA noted as open question, implementation not specified) |
| **"Export my data" button** | FERPA grants students inspection rights; Notre Dame compliance will require this | M | A | Entrepreneur | No — FERPA is an open question but no concrete implementation path |
| **Password reset flow** | Auth fallback when magic links fail (email not delivered, spam folder) | S | A | All | No — plan specifies Supabase Auth magic link + email/password but no explicit reset flow |
| **Form draft auto-save** | Long forms killed the program's survey response rates. Draft saving is why Typeform beats Google Forms | S | H | Entrepreneur | Partial (H mentions animated forms with draft saving) |
| **Coordinator "quick-add participant"** | Add a new intake record in <2 minutes during an intake call without leaving the coordinator view | S | B | Coordinator | Not specified — B3 covers the update screen but not initial intake |
| **Step-level personal notes** | Entrepreneur needs to attach their own notes to any step (different from coordinator notes) | S | D | Entrepreneur | D4 specifies the step detail page but "personal notes" is a single word — needs explicit spec |
| **Accessible skip-to-content link** | WCAG AA minimum is Track J, but skip links are a 5-minute implementation that should be built from the start | XS | H | All (screen readers) | No — accessibility is J-phase only |
| **Broken link / 404 page** | WordPress→Next.js 301 redirects will miss some URLs. Users will land on 404s | S | H | Public | Mentioned in context of redirects but no 404 page design specified |
| **Mobile-first chat composer** | The audience is described as mobile-heavy. A bottom-pinned, touch-friendly chat input is qualitatively different from the desktop pattern | S | E | Entrepreneur | Not specified — E1 says "streaming, message history" but no mobile layout spec |

---

## Differentiators

Features that put this product above the bar. Not expected, but meaningfully raise the product.

| Feature | Value Proposition | Complexity | Track | User Types | In Plan? |
|---------|-------------------|------------|-------|------------|----------|
| **"Today's Focus" widget** | Instead of showing all 80 steps, surface the single next recommended step with a verb ("Today: Register your business — Step 28"). Duolingo does this well. Reduces decision fatigue | M | D | Entrepreneur | No — plan shows "next 3–5 steps" but not the opinionated "one thing today" framing |
| **Milestone certificate PDF download** | Entrepreneurs completing Step 28 (business registration), Step 33 (EIN), Step 58 (first sale) should be able to download a certificate to share. Real-world signal value for WMBE and funding applications | M | D | Entrepreneur | Mentioned as "digital certificate" but no download/share mechanism |
| **Cohort activity feed** | Anonymized real-time feed: "Someone in the South Bend February 2025 cohort completed Step 48 today." Not a leaderboard — narrative, not competitive | M | G | Entrepreneur | No — plan shows anonymized peer *progress* (median count) but not an activity feed narrative |
| **AI prompt suggestions ("Ask about this step")** | On each step detail page, surfacing 3 pre-written questions the entrepreneur can send directly to the Financial Guide ("Why does this matter for my business type?", "What happens if I skip this?", "Help me do this step"). Closes the gap between curriculum and chat. Khanmigo has this | S | E/D | Entrepreneur | No |
| **Conversation feedback (thumbs up/down)** | Let entrepreneurs rate individual AI responses. Feeds the eval dashboard. Reduces "silent bad responses" | S | E | Entrepreneur | Not specified — E8 has an eval suite but no user-facing feedback mechanism |
| **Coordinator "follow-up reminder" queue** | Coordinator schedules a follow-up for an entrepreneur ("Check back in 2 weeks on Step 28 status"). Auto-surfaces on the coordinator dashboard at the right time. Apricot/Bonterra standard | M | B | Coordinator | No |
| **Coordinator saved views / filters** | "Show me all South Bend entrepreneurs who haven't updated their metrics in 90 days" saved as a view. Salesforce/HubSpot standard. Dramatically reduces triage time | M | B | Coordinator | No — B1 shows a city-scoped list but no saved filter system |
| **Bulk coordinator action: send nudge** | Select 10 inactive entrepreneurs → "Send inactivity email" in one click. Replaces the current cold-call workflow. Bonterra Apricot has this | M | B | Coordinator | No |
| **Content version history for curriculum pages** | When the professor updates Step 14, show a changelog. Consultants and coordinators need to know what changed | M | Admin | Admin, Professor | No — /admin/content is specified but no versioning |
| **AI response citations (step links)** | When the Financial Guide answers a question, it should cite the specific step number and link directly to it ("This relates to Step 21 — Determine your sales channel strategy"). Grounds responses and drives curriculum engagement | M | E | Entrepreneur | Not specified — E8 measures grounding but the UI citation pattern is unspecified |
| **Cohort peer chat (optional, gated)** | Opt-in cohort-scoped chat channel for a cohort. Not threaded Slack — more like a simple message board. Evidence from Maven, Disco: peer interaction in cohort platforms increases completion rates | L | G | Entrepreneur | No — G6 shows cohort visibility but no peer communication surface |
| **Language preference persisted per-user** | Store chosen language in the user profile (not just a cookie). Ensures AI responses, email notifications, and SMS come in the user's language consistently | S | H | Entrepreneur | No — next-intl is mentioned but user-level language preference storage is not |
| **Coordinator session notes with AI extraction** | Project plan §4 (AI table) specifies this, but it is not in any Track B or F task. After a coordinator types call notes, Haiku extracts metric updates and step changes for confirmation. Closes the gap between the plan's AI table and the implemented feature list | M | B | Coordinator | Plan §4 yes, Track B/F tasks NO |
| **Inactivity-triggered SMS for US entrepreneurs (not just international)** | The SMS track (I) is scoped only to international cohorts. US entrepreneurs who have gone 30+ days without a dashboard login should also get a gentle SMS nudge. Opt-in. Evidence: SMS open rates 90% within 3 minutes vs 10% for email | S | F/I | Entrepreneur | No — Track I is explicitly "international cohorts" only |
| **Public outcome metrics dashboard** | A public-facing page (part of the public site) showing aggregate program outcomes: "400+ entrepreneurs, average 2.3x revenue growth at Y1, 71% still in business at Y2." Anchors the "Named Expert + Outcome" hero. Hello Alice and Year Up do this well | M | H | Public | No — outcomes data is in /admin but no public-facing aggregate view |
| **Consultant assignment history** | Track who was assigned to each entrepreneur, when, and session notes over time. Currently the Airtable "Assigned Mentor" is a free-text string. The new system has a mentor_requests table but no assignment history view | M | G | Coordinator, Consultant | Not explicitly specified |

---

## Anti-Features

Features to deliberately NOT build — and why. This list preserves scope discipline.

| Anti-Feature | Why Avoid | What to Do Instead | Source |
|--------------|-----------|-------------------|--------|
| **Login streaks / streak counters** | Teaches users to open and close the app without getting value. Wrong behavioral target for adult business owners. Creates shame when broken. Duolingo works because language practice IS the streak — the 80 Steps don't work this way | Show "steps completed this month" and "days since last activity" as neutral facts, not a gamification mechanic | Research: SaaS gamification studies; PROJECT_PLAN.md §3 anti-pattern section |
| **Leaderboard** | Explicitly called out as a risk in PROJECT_PLAN.md §11. Demoralizes laggers in an already-stressed first-gen entrepreneur audience | Cohort median shown as context, never rank | PROJECT_PLAN.md §11 |
| **Dark mode** | Wrong audience — warm cream base is a brand decision. First-gen entrepreneurs on mobile aren't developers | Respect OS-level prefers-color-scheme for accessibility (high-contrast mode) but don't add dark mode to the design system | PROJECT_PLAN.md §8 |
| **General-purpose AI chatbot** | Products that survived in production (Ramp Copilot, Shopify Sidekick) stayed narrow. Open-ended products died | Financial Guide: narrow, named, grounded, no "ask anything" | PROJECT_PLAN.md §3, §13 |
| **Tax / legal / investment advice** | Liability. Notre Dame institutional risk. IRB review may prohibit this explicitly | Hard guardrail in system prompt; welfare escalation trigger | PROJECT_PLAN.md §3 |
| **Form gates on public curriculum** | 80 Steps are public benefit content. Gating them rewards early users and punishes curious newcomers. Khan Academy doesn't gate textbooks | Login unlocks tracking and personalization, not content | PROJECT_PLAN.md Out of Scope |
| **Typeform / Tally / external forms** | Breaks brand consistency; PII leaves our system; can't integrate with Supabase natively without an extra layer; costs money at scale | Native React + React Hook Form + Framer Motion — owned by us | PROJECT_PLAN.md Out of Scope |
| **Native iOS/Android app (v1)** | 15-week summer timeline. Mobile-responsive web + PWA install covers ~80% of native value. Native is an enormous additional surface to maintain | PWA manifest + service worker for installability; revisit as v2 | PROJECT_PLAN.md Out of Scope |
| **Full Typeform-style one-question-per-screen for every form** | Typeform achieves 40–80% higher completion by isolating questions, but this is highest-value for long lead-gen forms, not quick coordinator log-updates. Over-animating a 3-field "log a call metric" screen adds friction, not delight | Animated multi-step forms for the long intake and follow-up flows; fast single-screen for coordinator log-update | Form UX research |
| **Emoji/mascot characters in UI** | Explicitly anti-pattern per PROJECT_PLAN.md §8. Condescending for adult business owners | Real photography of real entrepreneurs; typography-led celebration moments | PROJECT_PLAN.md §8 |
| **Carousel testimonials** | Low engagement, hard to make accessible, adds maintenance burden (sourcing quotes and photos) | Static grid with 3–4 strong case study cards; link to /stories | PROJECT_PLAN.md §8 |
| **Cohort comparison by rank** | Same as leaderboard concern. Even "you are in the top 30%" creates anxiety for 70% of users | Aggregate cohort context: median steps, range, most-recently-completed step in cohort | Research: cohort platform studies |
| **Real-time co-editing of step content** | Professor is the single author. Wiki-style co-editing introduces version conflicts and dilutes the voice | Admin content CMS with version history and a review queue; professor is sole approver | Architecture constraint |
| **Embedding Google Sheets via iframe as the canonical consultant surface** | iframe embeds are read-only from the host page; they break on mobile; CSP and X-Frame-Options often block Google Sheets; session auth doesn't pass through. The plan says "embed/link" — linking is better than iframe | Provide a well-organized link hub for each consultant's assigned spreadsheets + participant context, with a "open in Sheets" button | Google Sheets embed research |
| **AI-generated full curriculum translations without human review** | AI translation of educational/financial content can introduce subtle errors that mislead entrepreneurs. Plan correctly specifies human review — this must not be cut for speed | AI draft → coordinator or paid translator review → publish; never auto-publish AI-only translations | PROJECT_PLAN.md §9 |

---

## Feature Dependencies

```
Cohort activity feed → needs anonymized participant data (Track A)
"Ask about this step" prompt suggestions → needs step detail pages (Track D) + chat (Track E)
AI response citations → needs step detail pages (Track D) + RAG tagging (Track C)
Conversation feedback (thumbs up/down) → needs chat UI (Track E)
Milestone certificate download → needs milestone events (Track D) + Resend or PDF gen
Coordinator follow-up reminder queue → needs participant detail view (Track B)
Coordinator saved views → needs participant list (Track B)
Cohort peer chat → needs cohort data model (Track A) + auth (Track A)
Language preference per-user → needs auth profile (Track A)
Public outcomes dashboard → needs longitudinal metrics in Supabase (Track A + D)
"Export my data" → needs auth + RLS (Track A) + complete data model
Audit log → needs auth layer (Track A) — must be built before PII enters production
In-app notification bell → needs notification queue (Track D or separate infra layer)
```

---

## MVP Recommendation

The minimum that makes the product feel intentional and not a prototype:

**Priority 1 (blocks usability):**
1. Session timeout + idle warning (FERPA blocker)
2. Audit log for PII access (FERPA blocker — must land before production)
3. "Export my data" (FERPA blocker)
4. Password reset / magic link failure fallback
5. Email notification preferences (unsubscribe)

**Priority 2 (drives adoption):**
6. "Today's Focus" widget — single-step recommendation
7. "Ask about this step" prompt suggestions on each step detail
8. Conversation history sidebar (cross-session, not just in-session)
9. Coordinator quick-add participant (intake during a call)
10. Coordinator follow-up reminder queue

**Priority 3 (differentiates):**
11. Milestone certificate PDF download
12. In-app notification bell
13. AI response citations with step links
14. Conversation feedback (thumbs / 5-star on AI responses)
15. Public outcome metrics page

**Defer to post-launch:**
- Cohort peer chat (social moderation overhead; coordinate with ND compliance)
- Cohort activity feed narrative (needs anonymization review)
- Consultant assignment history (nice to have; coordinators can see mentor_requests table)
- US inactivity SMS (build after Track I is proven internationally)

---

## FERPA/Compliance Features (Compliance-Critical — Block Production)

These are not nice-to-haves. Notre Dame's compliance office (open question #7 in PROJECT_PLAN.md) will ask for all of these before clearing production rollout.

| Feature | Compliance Requirement | Implementation Notes | Complexity | Track |
|---------|----------------------|----------------------|------------|-------|
| **Immutable audit log** | FERPA: every access to a student record must be logged with user identity, timestamp, IP, and action. Log must be immutable — even admins cannot delete it | Supabase table with SECURITY DEFINER insert-only policy. Log: `user_id`, `action`, `resource_type`, `resource_id`, `ip_address`, `timestamp`. Store 7 years minimum | M | A |
| **Export my data (DSAR)** | FERPA grants inspection rights. User clicks "export my data" → receives a ZIP of their profile, step progress, conversation summaries, metrics within 30 days | Supabase Edge Function that queries all participant-owned tables, serializes to JSON/CSV, emails download link via Resend | M | A (add to schema phase) |
| **Delete my data (right to erasure)** | FERPA allows amendment requests; California residents have CCPA deletion rights; ND will likely require this | Soft-delete with 30-day grace, then hard cascade delete. Conversation summaries and AI interaction logs must also be deleted. Coordinator-entered notes may be excluded (program records) — get legal guidance | L | A |
| **Data residency documentation** | ND IT will ask: where is PII stored? Which sub-processors have access? | Supabase (us-east-1), Vercel (document region), Anthropic API (PII-in-prompts policy), Twilio, Resend — document the data flow diagram and sign DPAs with each sub-processor | S | A |
| **AI data handling disclosure** | FERPA + IRB: entrepreneurs must know their conversation data is processed by Anthropic's API. Consent must be explicit, not buried in ToS | Add explicit consent checkbox during onboarding: "Your conversation data is sent to Anthropic's API to power the Financial Guide. Notre Dame's data use policy applies." Must be opt-in, not opt-out | S | D (onboarding) |
| **Role-based access logs** | Coordinators must only see their city's participants (RLS handles this). But when a coordinator accesses a record, it must be logged — not just enforced | Audit log must include coordinator access events, not just admin | S | A |
| **Session inactivity timeout** | Standard security requirement for PII-handling apps; ND IT will require it | 30-minute inactivity → session invalidation + redirect to login with "session expired" message | S | A |

**Note:** These 7 items should be treated as a prerequisite to Track J (Launch), not as polish. The compliance review cannot happen without them being demonstrably implemented. Add them as Track A deliverables (schema-level) and Track D deliverables (UI-level for consent + export).

---

## Phase-Specific Notes for Roadmapper

| Track | Gap / Addition |
|-------|---------------|
| A (Data Foundation) | Add: audit log table, export/delete infrastructure as schema. Add: data residency documentation as a deliverable. |
| B (Coordinator Tools) | Add: quick-add participant screen. Add: follow-up reminder queue. Add: saved views/filters. Add: bulk "send nudge" action. Add: coordinator session notes with Haiku extraction (exists in plan §4 AI table but NOT in Track B tasks). |
| D (Entrepreneur OS) | Add: "Today's Focus" widget spec. Add: certificate PDF download mechanism. Add: in-app notification bell. Add: notification preferences screen. Add: AI data handling consent at onboarding (FERPA). Add: personal step notes spec (exists as a phrase, needs user story). |
| E (Financial Guide) | Add: conversation history sidebar (cross-session). Add: prompt suggestions ("Ask about this step") on step pages, deep-linking to chat. Add: conversation feedback UI (thumbs up/down). Add: AI response citations with step links. Add: mobile chat composer spec (bottom-pinned, thumb-accessible). |
| G (Mentor + Cohort) | Add: consultant assignment history view. Add: cohort activity feed (anonymous narrative, not rank). Add: optional cohort peer message board (scope carefully with compliance). |
| H (Public Site) | Add: public outcome metrics dashboard. Add: language preference stored in user profile (not just cookie). Add: 404 page. Add: skip-to-content link (WCAG, not a J item). |
| I (SMS) | Expand scope to include opt-in US inactivity SMS, not just international cohorts. |
| Admin | Add: curriculum content version history. Add: AI eval dashboard connected to user-facing conversation feedback. |

---

## Sources

- YC Startup School curriculum and engagement mechanics: https://www.startupschool.org/curriculum
- Khanmigo features: https://www.khanmigo.ai/learners, https://avidopenaccess.org/resource/khanmigo-as-an-ai-personal-tutor-and-assistant/
- Bonterra Apricot case management features: https://www.bonterratech.com/product/apricot, https://www.capterra.com/p/123342/Bonterra-Case-Management/reviews/
- Typeform vs Tally conversational form patterns: https://www.typeform.com/blog/typeform-vs-tally, https://tally.so/help/tally-a-free-typeform-alternative
- SaaS onboarding / progressive disclosure: https://userpilot.com/blog/progressive-disclosure-examples/, https://designrevision.com/blog/saas-onboarding-best-practices
- Notification system patterns: https://www.magicbell.com/blog/notification-system-design, https://moosend.com/blog/milestone-emails/
- Cohort learning platform features: https://www.disco.co/blog/best-cohort-platforms-with-community-2026
- LLM eval + monitoring: https://www.confident-ai.com/knowledge-base/compare/10-llm-observability-tools-to-evaluate-and-monitor-ai-2026, https://langfuse.com/faq/all/chatbot-analytics
- FERPA compliance requirements: https://www.island.io/content/compliance/ferpa, https://dulac.nd.edu/community-standards/resources/ferpa/
- Data subject access requests: https://www.clym.io/blog/data-subject-access-requests-in-2024-the-complete-guide-to-dsrs
- Multilingual UX: https://daily.dev/blog/10-ui-localization-best-practices-for-developers/, https://simplelocalize.io/blog/posts/ui-localization-best-practices/
- AI chatbot conversation history UI: https://www.patternfly.org/patternfly-ai/chatbot/chatbot-conversation-history/, https://deepwiki.com/vercel/ai-chatbot/3.4-sidebar-and-navigation
- Google Sheets embed limitations: https://www.bardeen.ai/posts/notion-embed (iframe = read-only window)
- CRM mobile + fast-entry patterns: https://www.aufaitux.com/blog/crm-ux-design-best-practices/, https://www.insightly.com/blog/crm-mobile-app/
- SaaS engagement / inactivity nudges: https://www.chameleon.io/blog/user-engagement-strategy, https://uxcam.com/blog/saas-customer-retention/
- Nonprofit social proof / public outcomes: https://nonprofithub.org/5-types-of-social-proof-every-nonprofit-should-add-to-their-website/
