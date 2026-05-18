# Anthropic Zero Data Retention Request — Draft

**Status:** Draft awaiting Mason's send
**Drafted:** 2026-05-17
**Closes:** GATE-01
**Submit via:** https://www.anthropic.com/contact-sales (preferred) OR direct email to enterprise sales if a contact has been provided
**From:** mvecera@nd.edu (Mason Vecera, IT, McKenna Center for Human Development and Global Business, University of Notre Dame)

---

**Subject:** Zero Data Retention request — University of Notre Dame, McKenna Center

We are an educational program at the University of Notre Dame (the Urban Partnership
for Business Innovation / Ignite program) building an AI assistant for entrepreneur
participants in our 80-step curriculum. Audience: ~2,200 entrepreneurs across 73
cities globally over the program's lifetime, with ~300-500 active in any 6-month
window.

We need:

1. **Zero Data Retention agreement** covering `claude-sonnet-4-6` and
   `claude-haiku-4-5` (Messages API + tool use) for our production deployment.
2. **Confirmation of the standard DPA** — we understand the DPA is auto-incorporated
   in the Commercial Terms; we're flagging this for our Notre Dame compliance
   review which will ask.
3. **Pointer to the current sub-processor list** for our DPA inventory.

Notre Dame compliance is FERPA-bound; we use opaque `participant_id` (bigint) in all
prompt payloads (no names or emails), but FERPA-regulated education records may
still appear in free-text conversation content, which is why we need ZDR.

Timeline: we'd like the ZDR arrangement in place before our pilot cohort goes live
in approx. 2026-08. Please route this to the appropriate enterprise sales contact
and let me know who will be working with us.

Thanks,
Mason Vecera
IT, McKenna Center for Human Development and Global Business
University of Notre Dame
mvecera@nd.edu

---

## Notes for Mason

- The contact-sales form requires: company name, email, country, expected use case + scale.
  Put "University of Notre Dame / McKenna Center" as company name, paste the body above
  into the use-case field (it's the substantive content).
- **Closure bar (per D-10):** confirmation must be a HUMAN reply. Autoresponder
  ("thanks for contacting us, we'll get back to you within X business days") does
  NOT count. A sales-rep reply ("Got it, routing to legal, John will be in touch")
  DOES count.
- When the reply arrives, save it to
  `.planning/phases/00-pre-track-a-gates/evidence/anthropic-zdr-confirmation-reply.md`
  (paste body + From/To/Date headers; redact any signed-URL tokens in signature/CTA links).
- Do NOT paste any responses that include Anthropic-internal pricing, account IDs, or
  Anthropic-internal contact directory info — redact before saving.
