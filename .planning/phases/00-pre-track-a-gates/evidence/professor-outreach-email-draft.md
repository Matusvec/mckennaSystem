# Professor Outreach Email — Calendar Booking + Video Hosting (Draft)

**Status:** Draft awaiting Mason's send
**Drafted:** 2026-05-17
**Closes:** GATE-06 (calendar) + GATE-08 (video hosting)
**From:** mvecera@nd.edu
**To:** [Professor — Mason fills in the address]
**Notes:** STATE.md lists "Professor name + bio + photo" as Open Question #1. If the
professor's exact name is not yet known to Claude, Mason fills the [Professor] tokens
when sending.

---

**Subject:** 4-hour content review for the Ignite curriculum + a video hosting question

Hi [PROFESSOR NAME],

I'm rebuilding the Ignite operating system (the new site that will replace
igniteupbi.org) and I want to make sure your curriculum content lives in a place we
can keep using and extending — especially as we wire up the AI Financial Guide that
will be grounded in your workbook and lectures.

Two asks:

**1. 4-hour content review block, weeks of June 15-22 or June 22-29.**

I'd like a single 4-hour session (with reasonable breaks) where we walk through the
80-step content, you flag anything you'd like to refine before it goes into the RAG
corpus for the chatbot, and we identify what's missing from the existing workbook.
This is the most important gate for the AI work — without your review, the chatbot
will be shallow.

Please pick a time that works in this window: [Mason inserts a calendar link or 2-3
proposed times before sending].

**2. Where do your lecture videos live today?**

For the new site, the entrepreneur dashboard will embed a video on each step's
detail page. I need to know where the master copies are:

(a) On a hosted platform already (YouTube, Vimeo, Notre Dame's own video service,
    Panopto, etc.) — please send the channel/account URL and we'll embed from there.

(b) As loose files on a drive/Dropbox/Box — please tell me and we'll move them to
    YouTube Unlisted as a starting point (private, only accessible from our site,
    easy to swap out later for a paid service if we want better analytics or
    branded player).

Thanks — happy to do a quick 15-minute call first if it's easier to talk through.

— Mason

---

## Notes for Mason

- Before sending, fill in the [PROFESSOR NAME] greeting and the proposed times / calendar
  link.
- Closure bar GATE-06 (per D-11): a 4-hour block accepted in the 2026-06-15 to
  2026-06-28 window. Save the accepted calendar event as a `.ics` export OR a
  screenshot at `.planning/phases/00-pre-track-a-gates/evidence/professor-calendar-event.{png,ics}`,
  and write a brief markdown note at `professor-calendar-event.md` recording the
  accepted date/time.
- Closure bar GATE-08 (per D-13): the professor's reply on video hosting determines
  ADR-0004's Decision section. Two possible outcomes are pre-drafted in ADR-0004
  (see `.planning/decisions/ADR-0004-video-hosting.md`); Mason picks the one matching the reply
  and fills in the finalized date + status.
- If the professor pushes back on the 4-hour block (sabbatical, conflict, prefers
  two 2-hour blocks), accept any equivalent arrangement that fits in the window.
  Document any departure from the 4-hour-single-block ideal in the calendar
  evidence note.
- **DO NOT** paste any participant emails, names, or PII into the message. Talk in
  program-level terms.
