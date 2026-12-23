# CareerLift v0.1 PRD — Four-Person Adversarial Audit

## 1. Task-Rule Compliance Check

* **PASS** — Five-layer framework strictly in order (Layer 1: What, Layer 2: Who, Layer 3: What Exactly, Layer 4: How, Layer 5: When and What If).
* **PASS** — Version `0.1`, owner (`Ibitayo Emmanuel Anuoluwapo`), 30-day timeframe, 3 AI requests/day free tier.
* **PASS** — At least two numeric goals with measurable success metrics (55% CV completion, 40% cover letter export).
* **PASS** — At least three personas (Tunde on 2GB RAM phone, Amina as NYSC corps member, Chinedu as career switcher).
* **PASS** — One `User Journey — With Emotions` and one `User Flow — Steps Only`, clearly labelled.
* **PASS** — Every feature has a description, priority (`Must have`, `Should have`, or `Later`), and Done-When condition.
* **PASS** — Zero Fabrication Rule included in AI behaviour rules.
* **PASS** — Quality rules for speed, security, privacy, cost, accessibility, and responsiveness.
* **PASS** — Web app first; stack (Next.js, TypeScript, Prisma, PostgreSQL); models (Gemini primary, DeepSeek secondary).
* **PASS** — Photo limit (JPG, PNG, WEBP; max 2 MB, max width 2,000 px) and voice limit (max 60s, WebM converted to OGG or MP3).
* **PASS** — Passwordless email-code auth; English primary; Markdown export; pasted job descriptions only (URL import in Out of Scope / Later with reason).
* **PASS** — Companion context file links included (`agent.md`, `docs/audit/prd-debate.md`, `docs/audit/conflict-audit.md`, `docs/audit/workspace-test.md`, `docs/evidence/careerlift-evidence.md`, `agents/skills/<skill-name>/skill.md`).
* **PASS** — Explicitly no database schema/tables/code.
* **PARTIAL** — Every assumption explicitly labelled `[ASSUMPTION]`: most are tagged, except implicit assumptions like the 30-day launch date (`December 23, 2026`), UTC/WAT reset ambiguity inside the feature table, and Gemini/DeepSeek multimodal parity assumptions.
* **PASS** — At least four edge cases (blurry photo, empty recording, user asking the AI to lie, model hitting its limit).
* **PASS** — Ends with a Reliability Check.

---

## 2. Four-Person Adversarial Debate

### Round 1: Layer 1 & Layer 2 (Metrics, Personas, Journey vs. Flow, Markdown Export Reality)

* **Product Manager:** Challenges the headline targets:
  > "Achieve a 55% CV completion rate among users who start a CV draft within 30 days of launch `[ASSUMPTION]`."
  Argues that 55% completion on a first-time mobile AI tool with no baseline is uncalibrated vanity math, and pairing it with a 3-request daily cap risks starving multi-turn CV coaching before export.
* **Nigerian Graduate:** Pushes back on export usability:
  > "She downloads/copies the Markdown CV and cover letter to submit her application."
  No Nigerian graduate is attaching a `.md` file to a Paystack-linked graduate trainee portal or sending raw Markdown to a Lagos recruiter without converting it first.
* **Skeptical Engineer:** Clashes with the Nigerian Graduate over adding richer export formats right away:
  > "Heavy visual PDF/DOCX template builders."
  Refuses to own client-side PDF/DOCX layout engines in v0.1, noting that the PRD's own flow contradicts itself by promising Markdown-only export while users still have to paste into external editors.
* **AI Trust Reviewer:** Warns that PM's activation push ignores grounding friction:
  > "Amina hears about CareerLift in a CDS group, opens the web app on mobile data, and requests a one-time email sign-in code (no password)."
  If an unverified user can burn 3 AI turns on a throwaway email address, abuse and prompt-testing costs spike before any real graduate finishes a CV.

**Resolved Concrete Fixes (Round 1):**
1. **Goals & Quota Alignment (Layer 1 & Layer 3):** Change the CV completion target to a directional benchmark tied to an instrumentation milestone (`[ASSUMPTION] 55% directional target pending baseline recalibration after the first 100 completed drafts`) and clarify whether a request means one user turn or one full CV/cover-letter run.
2. **Markdown Export Framing (Layer 2 & Layer 3):** Update the journey and export copy to explicitly state that Markdown export is for copy/paste into Google Docs, Word, or email, with visible guidance that `.md` is not a direct recruiter submission format.

### Round 2: Layer 3 (Scope, Done-When Criteria, AI Behaviour Rules, Zero Fabrication)

* **AI Trust Reviewer:** Attacks the testability of the grounding rule:
  > "100% of test cases with missing metrics produce placeholders or questions rather than invented numbers."
  "100%" on non-deterministic LLM output is a fantasy unless the PRD defines the evaluation corpus, adversarial prompts, and scoring rubric.
* **Skeptical Engineer:** Challenges the quota feature's acceptance test:
  > "4th request in a UTC/WAT day window is blocked with remaining quota and reset info."
  "UTC/WAT" is a contradiction, not a testable spec—engineering cannot pass a CI check against an ambiguous timezone.
* **Product Manager:** Confronts the AI Trust Reviewer on scope bloat:
  > "Optional prompts for NYSC status, PPA outcomes, and grading scales (First Class, 2:1, HND)."
  Keeps it as `Should have`, but warns that if NYSC/HND/2:2 rules are only "optional prompts," the coach will still mishandle Nigerian credentials when users omit them.

**Resolved Concrete Fixes (Round 2):**
1. **Zero Fabrication Done-When (Layer 3):** Replace `100% of test cases` with zero tolerance for fabricated employers, degrees, dates, or metrics across a fixed red-team fixture set, requiring explicit placeholders such as `[NEEDS VERIFICATION]` or `[ADD MEASURABLE IMPACT]` when missing.
2. **Timezone Lock (Layer 3):** Replace `UTC/WAT day window` with `Africa/Lagos (WAT, UTC+1) [ASSUMPTION]` reset boundary.

### Round 3: Layer 4 & Layer 5 (2GB RAM Media/Audio Pipeline, Gemini-to-DeepSeek Fallback, Security/Privacy, Edge Cases)

* **Skeptical Engineer:** Targets the client-side audio requirement:
  > "voice notes (max 60 seconds; WebM converted to OGG or MP3 prior to upload)"
  In-browser transcoding from WebM to MP3/OGG on a 2GB RAM Android Chrome tab is slow, memory-heavy, and frequently fails—forcing a fallback to server-side processing or raw upload.
* **AI Trust Reviewer:** Counters the Engineer on server-side media handling:
  > "apply retention/deletion rules for uploaded media `[ASSUMPTION]`."
  Moving raw audio/photo transcoding to the server without a hard TTL, encryption-at-rest rule, or PII redaction policy increases NDPA exposure.
* **Product Manager:** Challenges the fallback wording:
  > "DeepSeek (serves as fallback for eligible text generation/rewriting when Gemini experiences rate limits, timeouts, or outages, subject to modality compatibility)."
  If Gemini fails on a photo or voice request, DeepSeek cannot silently rescue the multimodal step without a transcription/OCR bridge—so the fallback contract is underspecified.

**Resolved Concrete Fixes (Round 3):**
1. **Audio Pipeline Spec (Layer 3 & Layer 4):** Permit bounded browser-native audio upload (`OGG`, `MP3`, or `WEBM` within 60 seconds) with graceful fallback/server-side normalization if client-side transcoding fails, and define a transcription/OCR step before any DeepSeek text fallback.
2. **Retention & Edge-Case Hardening (Layer 4 & Layer 5):** Add explicit quota-abuse protection on email-code sign-in, set a provisional 24-hour TTL for raw uploaded media (`[ASSUMPTION]`), and specify that blurry-photo/empty-recording rejections do not decrement the 3/day quota.

---

## 3. Audit Scorecard

| Category | Score (1–5) | Justification |
| --- | :---: | --- |
| Layer Structure & Completeness | 5 | Follows all five layers in exact order with required metadata, links, and exclusions. |
| User & Nigerian Market Realism | 4 | Strong NYSC, PPA, HND/2:1, and 2GB RAM framing, though `.md`-only export needs clearer expectations. |
| Technical & Cost Feasibility | 3 | Client-side WebM-to-OGG/MP3 on 2GB RAM phones and Gemini-to-DeepSeek multimodal fallback lack concrete boundaries. |
| AI Safety, Trust & Grounding | 4 | Zero Fabrication Rule and paste-only JD scoping are solid, but NDPA retention TTLs remain unconfirmed. |
| Testability of Done-When Conditions | 3 | `UTC/WAT` ambiguity and `100%` LLM test claims need deterministic acceptance thresholds. |
| Edge-Case Resilience | 4 | Covers all four required edge cases well, though quota-refund behavior on failed media needs explicit wording. |

---

## 4. Ranked Fixes

### P0 (Blocker — Must Fix Before Build)
1. **Issue:** Ambiguous `UTC/WAT` quota reset rule.
   * **Owner/Layer:** Layer 3 (Feature Inventory) & Layer 5 (Open Questions)
   * **Exact PRD Change Required:** Lock the daily quota reset to `Africa/Lagos (WAT, UTC+1) [ASSUMPTION]` and state that rejected, empty, or blurry inputs do not consume a quota unit.
2. **Issue:** Underspecified Gemini-to-DeepSeek fallback for multimodal inputs.
   * **Owner/Layer:** Layer 4 (AI Models & Routing)
   * **Exact PRD Change Required:** Specify that DeepSeek fallback applies strictly to post-extraction text coaching/cover-letter steps (or after an independent transcript/OCR step), never as a direct image/audio drop-in.
3. **Issue:** Unverified `100%` LLM grounding claim in Done-When criteria.
   * **Owner/Layer:** Layer 3 (Feature Inventory)
   * **Exact PRD Change Required:** Define a fixed evaluation fixture suite with zero tolerance for fabricated employers/degrees/dates and explicit `[NEEDS VERIFICATION]` placeholders for missing metrics.

### P1 (High — Fix in v0.1 Revision)
1. **Issue:** Client-side WebM-to-OGG/MP3 transcoding risk on 2GB RAM Android devices.
   * **Owner/Layer:** Layer 2 (User Flow), Layer 3 (Scope/Features), Layer 5 (Risks)
   * **Exact PRD Change Required:** Permit bounded browser-native audio upload with graceful fallback/server-side normalization if client transcoding fails.
2. **Issue:** Missing concrete retention TTL for raw CVs, photos, and voice notes.
   * **Owner/Layer:** Layer 4 (Privacy) & Layer 5 (Assumptions)
   * **Exact PRD Change Required:** Add a provisional TTL (`[ASSUMPTION] auto-delete raw media within 24 hours of processing`) pending legal/NDPA sign-off.

### P2 (Medium — Clarify or Defer)
1. **Issue:** Recruiter expectation gap around Markdown-only export.
   * **Owner/Layer:** Layer 2 (User Journey) & Layer 3 (Screens/Export)
   * **Exact PRD Change Required:** Add microcopy noting that `.md` is for copy/paste into Docs/Word/email and defer styled PDF/DOCX export to a post-v0.1 release.
2. **Issue:** Uncalibrated 30-day conversion targets.
   * **Owner/Layer:** Layer 1 (Goals & Success Metrics)
   * **Exact PRD Change Required:** Label 55% and 40% explicitly as directional targets subject to recalibration after the first 100 completed drafts.

---

## 5. Final Verdict

**CONDITIONAL PASS (REVISE P0s FIRST)**

CareerLift has a clear Nigerian graduate focus, disciplined scope boundaries, and strong compliance with the five-layer PRD rules. However, engineering and trust sign-off should wait until the `UTC/WAT` reset ambiguity, Gemini-to-DeepSeek multimodal fallback contract, and deterministic grounding test criteria are locked.

---

### Reliability Check
* **Instructions & Constraints:** Followed. Adversarial four-person debate completed with verbatim quotes, concrete fixes for every disagreement, scorecard, ranked fixes, verdict, and zero code or database schema/tables.
* **Assumptions:** All new audit assumptions and proposed thresholds are explicitly labelled `[ASSUMPTION]`.
* **Gaps Requiring Human Verification Before Build:** Confirm final NDPA retention TTLs, verify whether `agent.md` and `docs/audit/*` files exist in the target repo, and benchmark client-side audio encoding on a physical 2GB RAM Android device.