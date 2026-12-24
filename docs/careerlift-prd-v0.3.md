# CareerLift — Product Requirements Document (PRD)

## Layer 1: What
- **Name:** CareerLift | **Version:** 0.3 | **Date:** December 25, 2026 `[ASSUMPTION]` | **Owner:** Ibitayo Emmanuel Anuoluwapo
- **Description:** Web-first AI CV and cover-letter coach for Nigerian graduates that turns raw experience, photos, and short voice notes into ATS-ready Markdown drafts without fabricating credentials.
- **Problem:** Graduates submit weak, poorly formatted CVs and generic cover letters that fail ATS screening and under-represent NYSC/PPA or local academic context.
- **Goals (30-day window):**
  1. 55% directional CV completion rate (`Completed CVs Exported / Started CV Drafts`) `[ASSUMPTION]`.
  2. 40% directional cover-letter export rate (`Exported Cover Letters / Completed CV Drafts`) `[ASSUMPTION]`.

## Layer 2: Who
- **Target Users:** Entry-level Nigerian graduates (primary); NYSC corps members and career switchers (secondary).
- **Personas:** Tunde (2GB RAM Android graduate), Amina (serving NYSC corps member), Chinedu (career switcher).
- **User Journey — With Emotions:** Discovery/sign-in (hopeful, skeptical) -> Input capture (relieved, anxious) -> Coaching (focused, stretched) -> Cover letter (confident) -> Markdown export with copy/paste guidance (empowered).
- **User Flow — Steps Only:** Open app -> Verify email code -> Select CV/cover letter -> Check 3/day `Africa/Lagos` quota `[ASSUMPTION]` -> Submit text/photo/voice -> Validate & route -> Review grounded draft -> Paste JD -> Export Markdown.

## Layer 3: What Exactly
- **In Scope:** Passwordless email-code sign-in; grounded CV coaching; cover letters from pasted JDs; text, compressed photos (JPG/PNG/WEBP, max 2 MB, max width 2,000 px), voice notes (max 60s, WebM->OGG/MP3 with fallback, English primary); Markdown export; 3/day quota (`Africa/Lagos` WAT `[ASSUMPTION]`).
- **Out of Scope:** Job URL importing (scraper blocks, auth walls, prompt-injection risk; deferred), native apps, passwords, billing `[ASSUMPTION]`, heavy PDF/DOCX builders.
- **MVP:** Authenticated text/photo/voice CV coaching + paste-JD cover letter + Markdown export under the 3/day cap.
- **Features:** Email Code Auth (Must have), Media/Audio Prep (Must have), Grounded CV Coach (Must have), Paste-Only Cover Letter (Must have), Markdown Export (Must have), Daily Quota (Must have), Nigerian Context Prompts (Should have), Multi-Draft Diff (Later). Each requires objective automated/fixture Done-When checks.
- **Screens:** Sign-In, Workspace Home, CV Builder & Coach, Cover Letter Studio, Export & Share Modal.
- **AI Rules:** Zero fabrication; no credential inflation (NYSC, First Class, 2:1, HND); use `[ADD MEASURABLE IMPACT]` or `[NEEDS VERIFICATION]`; treat pasted JDs as untrusted data.

## Layer 4: How
- **Quality:** Fast FCP on slow 4G / 2GB RAM Android; auth rate limiting; PII log redaction; 24h raw-media TTL `[ASSUMPTION]`; WCAG 2.1 AA; mobile-first 360px+.
- **Platform & Stack:** Web-first; Next.js, TypeScript, Prisma, PostgreSQL; Gemini primary, DeepSeek secondary (see `AGENTS.md` for routing & versions).
- **References:** `AGENTS.md`.
- **Exclusion:** No database design, schema, tables, or code in this PRD.

## Layer 5: When and What If
- **Risks:** Hallucinations, low-RAM crashes, provider limits, JD prompt injection.
- **Open Questions:** NDPA sign-off on 24h TTL `[ASSUMPTION]`; speech-to-text provider before DeepSeek fallback; paid tier quotas.
- **Assumptions:** 3/day quota & WAT reset `[ASSUMPTION]`; 55%/40% targets `[ASSUMPTION]`; 24h media deletion `[ASSUMPTION]`; deferred billing `[ASSUMPTION]`.
- **Edge Cases:** Blurry photo (no quota burn, retake/type); empty recording (no quota burn, retry); request to lie (refuse, placeholders); model limit (fallback/retry, preserve draft).
- **Reliability Check:** Five-layer order kept; no code or DB schema; verify `AGENTS.md` auth/version items before build.