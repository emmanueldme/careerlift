# CareerLift — Agent Instructions

## Layer 1: Project Summary & Context Map

**Project Summary:** CareerLift is an AI CV and cover letter coach for Nigerian graduates (web app first). All product requirements live in `docs/careerlift-prd-v0.2.md`; never duplicate them here.

**Context Map:**
- Product spec: `docs/careerlift-prd-v0.2.md`
- PRD audit: `docs/audit/prd-debate.md`
- Conflict audit: `docs/audit/conflict-audit.md`
- Workspace test log: `docs/audit/workspace-test.md`
- Evidence log: `docs/evidence/careerlift-evidence.md`
- Skills placeholder: `agents/skills/<skill-name>/skill.md` (none created yet)

---

## Layer 2: Tech Stack, Commands & Folder Structure

**Tech Stack & Approved Versions:**
- Runtime & package manager: Node.js `1.24` (verify local runtime), `npm`
- Framework & language: Next.js `16.5.3`, TypeScript `7`
- ORM & DB: Prisma (latest compatible), PostgreSQL
- Testing & quality: Playwright, ESLint, Prettier
- AI models: Gemini (primary), DeepSeek (secondary text fallback)
- Rule: Ask before installing any dependency outside this approved stack.

**Commands:**
- Dev server: `npm run dev`
- Production build: `npm run build`
- Lint: `npm run lint`
- Typecheck: `npx tsc --noEmit`
- Tests: `npm test`

**Folder Structure:**
- Root: `agent.md`, `.gitignore`, `docs/`, `agents/skills/`
- App code (once scaffolded): `src/` (or `app/`) and `prisma/`

---

## Layer 3: Coding Conventions & Security

**Coding Conventions:**
- Keep modules small, strictly typed, and formatted with Prettier; pass ESLint with zero errors.
- Validate all inputs and environment variables explicitly before use.
- Scope each change to at most **1 feature and 300 changed lines**.

**Security, Auth & AI Secrets:**
- **AI calls are server-only**; never call Gemini or DeepSeek from browser/client code.
- **Gemini -> DeepSeek fallback** triggers only on HTTP 429 / rate limits, request timeouts, or 5xx/provider outages, strictly for eligible post-extraction text, coaching, or cover-letter steps (never as a direct photo or raw audio replacement).
- **Passwordless email-code auth limits:** code expiry `2 min`, resend cooldown `60 sec`, max failed attempts `5`, lockout `10 min`.
- **Approved env vars only:** `DATABASE_URL`, `AUTH_SECRET`, `EMAIL_PROVIDER_API_KEY`, `GEMINI_API_KEY`, `DEEPSEEK_API_KEY`, `RATE_LIMIT_HMAC_SECRET`.
- Never commit `.env` files, log raw secrets/PII, or expose keys to client bundles.

---

## Layer 4: Boundaries & Permissions

- **Always run tests before saying "done":** run `npm run lint`, `npx tsc --noEmit`, `npm test`, and `npm run build` when code changes.
- **Migrations:** draft Prisma migration files only; **never apply** migrations (the human runs them).
- **Git:** commit only to feature branches matching `feat/<scope>` (e.g., `feat/auth-email-code`, `feat/cv-coach`); **never push** to any remote.
- **Require explicit human approval before:**
  - Deleting any file
  - Modifying the database schema
  - Running any production database command
  - Installing dependencies outside the approved stack
- **Never** push secret keys.
- **Never** build anything outside `docs/careerlift-prd-v0.2.md`.

---

## Layer 5: Agent Workflow & Definition of Done

**Workflow:**
1. Read `agent.md`, `docs/careerlift-prd-v0.2.md`, and relevant `docs/audit/*` files.
2. Write a short plan covering files to touch, risk checks, and scope (`<= 1 feature`, `<= 300 changed lines`).
3. Confirm branch matches `feat/<scope>` and build one small piece at a time.
4. Run lint, typecheck, tests, and build.
5. Report results clearly and update `docs/` or this file when rules change.

**Definition of Done (Loop):**
1. Scope check passes (`<= 1 feature`, `<= 300 lines`, in PRD).
2. Security checks pass (no client AI calls, no secrets, auth limits intact).
3. `npm run lint`, `npx tsc --noEmit`, and `npm test` pass (fix and re-run on failure).
4. Stop cleanly without pushing or applying migrations.

**Reporting & Self-Update:**
- End every task with: what changed, commands run + pass/fail output, open risks, and proposed `agent.md` updates if a recurring rule was missed.

---

### Reliability Check
- Follows the 5-layer framework strictly in order and stays under 150 lines.
- Points to `docs/careerlift-prd-v0.2.md` without copying PRD requirements.
- Includes no code, SQL, or Prisma schema; all rules are specific and testable.
- Flagged for verification: Node.js `1.24` and TypeScript `7` were written as supplied—confirm local versions (e.g., Node 24 vs. `1.24`) before scaffolding.