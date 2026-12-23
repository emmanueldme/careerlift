# CareerLift — Product Requirements Document (PRD)

## Layer 1: What

* **Product Name:** CareerLift
* **Short Description:** An AI CV and cover letter coach built for Nigerian graduates to turn raw experience, uploaded documents, photos, and short voice notes into ATS-ready CVs and tailored cover letters without fabricating credentials.
* **Version:** 0.2
* **Date:** December 23, 2026 `[ASSUMPTION]`
* **Owner:** Ibitayo Emmanuel Anuoluwapo

### Problem Statement
Nigerian graduates frequently send weak, poorly formatted CVs and generic, copy-pasted cover letters that fail Applicant Tracking Systems (ATS) and do not stand out to recruiters. Many candidates also lack desktop access or structured coaching to translate NYSC placements, informal internships, project work, and local academic records into clear role-aligned evidence.

### Goals & Success Metrics (30-Day Post-Launch Window)
1. **CV Completion Goal:** Achieve a 55% directional CV completion rate among users who start a CV draft within 30 days of launch, subject to recalibration after the first 100 completed drafts `[ASSUMPTION]`.
   * **Success Metric:** `Completed CVs Exported / Started CV Drafts` measured in product analytics over the 30-day window.
2. **Cover Letter Export Goal:** Achieve a 40% directional cover letter export rate among users who complete a CV draft within 30 days of launch, subject to recalibration after the first 100 completed drafts `[ASSUMPTION]`.
   * **Success Metric:** `Exported Cover Letters / Completed CV Drafts` measured in product analytics over the 30-day window.

---

## Layer 2: Who

### Target Users
* **Primary:** Entry-level Nigerian graduates (university, polytechnic/HND, and recent NYSC cohorts) applying for graduate trainee, internship, and junior roles.
* **Secondary:** Early-career switchers and NYSC corps members preparing CVs ahead of Passing Out Parade (POP).

### Personas
1. **Tunde (Fresh Graduate on a 2GB RAM Phone):** 23-year-old B.Sc. graduate in Ibadan using a budget Android device with 2GB RAM, intermittent 3G/4G data, and no laptop. Needs fast loads, compressed uploads, and plain Markdown export he can copy into Google Docs, Word, or email before submitting to portals.
2. **Amina (Serving NYSC Corps Member):** 24-year-old corps member balancing Place of Primary Assignment (PPA) duties, CDS meetings, and remote applications. Needs quick voice-note capture and clear NYSC/PPA framing without spending hours formatting.
3. **Chinedu (Career Switcher):** 27-year-old former retail supervisor transitioning into junior data/operations roles. Needs honest gap-bridging and role-tailored cover letters without inventing prior analytics titles.

### User Journey — With Emotions
1. **Discovery & Sign-In:** Amina hears about CareerLift in a CDS group, opens the web app on mobile data, and requests a one-time email sign-in code (no password). *Emotion:* Hopeful, slightly skeptical.
2. **Input Capture:** She snaps a photo of her printed CV and records a 45-second voice note describing her PPA project. *Emotion:* Relieved, mildly anxious about upload quality.
3. **Review & Coaching:** CareerLift flags missing metrics and asks targeted questions instead of guessing. *Emotion:* Focused, occasionally overwhelmed by edits.
4. **Tailored Cover Letter:** She pastes a job description and generates a targeted cover letter. *Emotion:* Confident, motivated.
5. **Markdown Export:** She copies or downloads the Markdown CV and cover letter with clear guidance that `.md` is a source format for pasting into Google Docs, Word, or email rather than a direct recruiter upload. *Emotion:* Empowered, ready to format and apply.

### User Flow — Steps Only
1. User opens CareerLift web app.
2. User enters email address and verifies one-time sign-in code (no password); auth endpoints enforce anti-abuse rate limits.
3. User selects **New CV** or **Cover Letter**.
4. System checks daily free-tier AI quota (3 AI requests/day `[ASSUMPTION]`, resetting on `Africa/Lagos` WAT, UTC+1 `[ASSUMPTION]`).
5. If quota is available, user provides input: text, compressed photo (JPG, PNG, WEBP; max 2 MB, max width 2,000 px), or voice note (max 60 seconds; client attempts conversion from WebM to OGG or MP3 before upload, with graceful fallback to bounded browser-native audio normalization on 2GB RAM devices).
6. System validates file/audio limits (rejected, blurry, or empty inputs do not decrement quota) and routes request to primary model (Gemini), with fallback to secondary model (DeepSeek) on eligible text/post-extraction failures.
7. System returns structured draft and missing-information prompts (no fabricated facts).
8. User edits draft and pastes target job description for cover letter generation.
9. User exports final CV and cover letter as Markdown.

---

## Layer 3: What Exactly

### Scope
* **In Scope (v0.2):**
  * Email-code authentication (passwordless).
  * Guided CV coaching and tailoring for Nigerian graduate contexts.
  * Cover letter drafting from **pasted job descriptions only**.
  * Multimodal inputs: text, compressed photos (JPG, PNG, WEBP; max 2 MB, max width 2,000 px), and voice notes (max 60 seconds; WebM converted to OGG or MP3 prior to upload where supported, with server-side normalization fallback for low-RAM browsers), English primary.
  * Markdown export for CVs and cover letters (with explicit copy/paste guidance for external document editors).
  * Daily free-tier request metering (3 AI requests/day `[ASSUMPTION]`, `Africa/Lagos` WAT reset `[ASSUMPTION]`).
* **Out of Scope (v0.2):**
  * **Job URL importing:** Excluded (and deferred to Later) because external job boards frequently block scrapers, change DOM layouts, require login walls, or expose prompt-injection payloads; pasted job descriptions are deterministic and safer.
  * Native iOS/Android apps.
  * Password-based authentication.
  * Paid billing/checkout workflows (`[ASSUMPTION]` monetization gating is deferred to a later release).
  * Heavy visual PDF/DOCX template builders (deferred to post-v0.2).

### MVP Definition
A mobile-first web app where an authenticated user (email code) can submit text, a compressed CV/record photo, or a 60-second English voice note within a 3-request/day free limit (`Africa/Lagos` WAT `[ASSUMPTION]`), receive grounded CV coaching and a cover letter from a pasted job description, and export both in Markdown.

### Feature Inventory

| Feature | Description | Priority | Done-When Condition |
| --- | --- | --- | --- |
| Passwordless Email Code Auth | Sign in via 6-digit email verification code with no password and rate-limited requests. | Must have | User can request, verify, expire, and rotate an email code and reach the workspace in automated tests with brute-force throttling active. |
| Client-Side Media & Audio Prep | Compress images to JPG/PNG/WEBP (max 2 MB, max width 2,000 px) and convert voice recordings (max 60s) from WebM to OGG or MP3 before upload, with graceful fallback normalization. | Must have | Oversized/invalid files are rejected client-side with clear guidance; valid inputs upload within bounds without crashing 2GB RAM test profiles. |
| Grounded CV Coach | Structures CV sections, highlights ATS gaps, and asks follow-up questions without inventing facts. | Must have | Zero critical fabrications (invented employers, degrees, dates, or fake metrics) across a fixed red-team fixture suite, with 100% placeholder/question fallback on missing numeric impact. |
| Cover Letter Generator (Paste Only) | Drafts a tailored cover letter from user CV data plus a pasted job description. | Must have | Generates a role-aligned Markdown cover letter referencing only verified CV/JD facts or explicit placeholders. |
| Markdown Export | Copy or download CVs and cover letters in clean Markdown with editor conversion guidance. | Must have | Exported Markdown preserves headings, bullets, and placeholders without broken syntax and displays clear copy/paste instructions. |
| Daily Free-Tier Quota | Enforces 3 AI requests/day per user on the free tier (`Africa/Lagos` WAT, UTC+1 `[ASSUMPTION]`). | Must have | 4th billable request in an `Africa/Lagos` day window is blocked with remaining quota and reset info; rejected/empty/blurry inputs do not consume quota. |
| Guided Nigerian Context Prompts | Optional prompts for NYSC status, PPA outcomes, and grading scales (First Class, 2:1, HND). | Should have | Users can toggle Nigerian context fields cleanly without breaking ATS readability or credential accuracy. |
| Multi-Draft History Comparison | Side-by-side diffing across historical CV versions. | Later | Users can compare two saved Markdown versions and restore prior sections. |

### Screens
* **Sign-In / Code Verification Screen:** Email input and one-time code verification.
* **Workspace Home:** Active CV/cover letter list, remaining daily AI request counter (`Africa/Lagos` reset time), and quick-action buttons.
* **CV Builder & Coach Screen:** Multimodal input drawer, section editor, grounded suggestions, and missing-info prompts.
* **Cover Letter Studio:** Job-description paste area, tone selector, and live Markdown preview.
* **Export & Share Modal:** Copy Markdown, download `.md` file controls, and microcopy explaining how to paste into Google Docs, Word, or email.

### AI Behaviour Rules
* **Zero Fabrication Rule:** The AI must **never** invent work experience, degrees, employer names, dates, metrics, certifications, or skills that the user did not provide. If information is missing, it must ask a targeted question or insert an explicit placeholder such as `[ADD MEASURABLE IMPACT]` or `[NEEDS VERIFICATION]`.
* **No Credential Inflation:** Do not upgrade HND, 2:2, Third Class, or unverified NYSC exemptions into higher classifications.
* **Cultural & Local Context:** Respect Nigerian CV conventions (clear NYSC status such as Completed/In Progress/Exempted where relevant, local grading terminology like First Class, Second Class Upper/2:1, HND, and clear separation of PPA duties from core experience).
* **Tone & Clarity:** Direct, encouraging, recruiter-literate English (primary for v0.2), avoiding buzzword stuffing.

---

## Layer 4: How

### Quality Rules
* **Speed & Performance:** Target First Contentful Paint under 2.5s on simulated slow 4G and responsive UI interactions on 2GB RAM Android browsers; stream AI responses where supported.
* **Security:** Short-lived hashed email codes, rate-limited auth endpoints, strict MIME/size/duration validation, server-side authorization checks, and no secrets in client bundles.
* **Privacy:** Minimize PII collection; redact/avoid logging raw CV text or transcripts in application logs; auto-delete raw uploaded media within 24 hours of processing `[ASSUMPTION]` pending NDPA review.
* **Cost:** Enforce per-user daily caps (3 AI requests/day `[ASSUMPTION]`), bound prompt/context lengths, compress media client-side, and route routine rewrites to lower-cost paths.
* **Accessibility:** WCAG 2.1 AA contrast, keyboard-navigable controls, visible focus states, screen-reader labels for upload/recording states, and captions/transcripts for audio feedback.
* **Responsiveness:** Mobile-first single-column layout at 360px width scaling cleanly to desktop viewports without horizontal overflow.

### Platform & Stack
* **Platform:** Web app first.
* **Stack:** Next.js, TypeScript, Prisma, and PostgreSQL.

### AI Models & Routing
* **Primary Model:** Gemini (handles multimodal inputs such as compressed photos and audio-derived workflows plus structured coaching).
* **Secondary / Fallback Model:** DeepSeek (serves strictly as fallback for eligible text generation, coaching, or cover-letter steps after OCR/transcription completes—never as a direct image or audio drop-in—when Gemini experiences rate limits, timeouts, or outages).

### Links to Other Context Files
* `agent.md`
* `docs/audit/prd-debate.md`
* `docs/audit/conflict-audit.md`
* `docs/audit/workspace-test.md`
* `docs/evidence/careerlift-evidence.md`
* `agents/skills/<skill-name>/skill.md`

### Explicit Database Exclusion
No database design, schema definitions, tables, columns, indexes, or ERDs are included in this PRD.

---

## Layer 5: When and What If

### Risks & Mitigations
* **Hallucinated Credentials:** Mitigate with strict system prompts, schema-guided outputs, placeholder enforcement, fixed red-team fixtures, and post-generation grounding checks.
* **Low-End Device Crashes / Data Exhaustion:** Mitigate with client-side image compression (max 2 MB, max width 2,000 px), graceful audio normalization fallback, and lightweight Markdown rendering.
* **Provider Outages or Quota Spikes:** Mitigate with Gemini-to-DeepSeek text/post-extraction fallback, request timeouts, retries with backoff, and daily free-tier caps.
* **Prompt Injection via Pasted JDs:** Mitigate by treating pasted job descriptions as untrusted data isolated from system instructions.

### Open Questions
* Exact legal/NDPA sign-off on the provisional 24-hour raw-media deletion TTL `[ASSUMPTION]`.
* Whether server-side speech-to-text uses a dedicated transcription provider or Gemini-only extraction prior to DeepSeek fallback.
* Whether future paid tiers should raise daily quota limits or add styled PDF/DOCX export.

### Assumptions
* `[ASSUMPTION]` Free tier allows 3 AI requests/day per user, resetting on `Africa/Lagos` (WAT, UTC+1).
* `[ASSUMPTION]` 30-day target rates (55% CV completion and 40% cover letter export) are directional pending baseline recalibration after the first 100 completed drafts.
* `[ASSUMPTION]` Raw CVs, photos, and voice recordings are auto-deleted within 24 hours of processing pending legal confirmation.
* `[ASSUMPTION]` Paid tiers and payment rails are deferred beyond v0.2.
* `[ASSUMPTION]` Companion audit/evidence files listed under context links exist or will be maintained in the repository.

### Edge Cases
1. **Blurry Photo:** Reject or warn before/after upload when resolution/sharpness is too low to read contact or role text; do not decrement the daily quota, and prompt user to retake in bright light or enter text manually.
2. **Empty Recording:** Detect silent, near-zero-energy, or 0-second audio after conversion/normalization; do not decrement the daily quota and ask the user to re-record or type.
3. **User Asking the AI to Lie:** Refuse fabrication of degrees, employers, dates, or metrics; explain the ATS/reference risk briefly and offer truthful reframing or `[NEEDS VERIFICATION]` placeholders.
4. **Model Hitting Its Limit:** On rate limit (429), timeout, or token exhaustion, attempt secondary fallback (DeepSeek) for eligible text/post-extraction steps; if both fail, preserve the user's draft locally/server-side and show a retryable status message without losing input.

---

### Reliability Check
* **Instructions & Constraints:** Followed. PRD v0.2 is delivered in Markdown using the five-layer framework in order, with all P0, P1, and P2 fixes applied, no code, and no database schema or tables.
* **Assumptions:** All assumptions and proposed thresholds are explicitly tagged `[ASSUMPTION]`.
* **Gaps Requiring Human Verification Before Build:** Confirm NDPA legal sign-off on the 24-hour TTL, benchmark audio handling on a physical 2GB RAM Android device, and verify companion file paths in the repository.