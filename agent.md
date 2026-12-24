# CareerLift — Agent Instructions (AGENTS.md)

## Layer 1: Project Summary & Context Map
- **Summary:** CareerLift is a web-first AI CV and cover-letter coach for Nigerian graduates. Product truth lives in `docs/careerlift-prd-v0.2.md`.
- **Context Map:** `docs/careerlift-prd-v0.2.md`, `docs/audit/prd-debate.md`, `docs/audit/conflict-audit.md`, `docs/audit/workspace-test.md`, `docs/evidence/careerlift-evidence.md`, `.agents/skills/<skill-name>/skill.md` (reconcile if repo uses `agents/skills/`).

## Layer 2: Tech Stack, Commands & Folder Structure
- **Stack:** Node.js `1.24` `[VERIFY]`, `npm`, Next.js `16.5.3`, TypeScript `7` `[VERIFY]`, Prisma (latest compatible), PostgreSQL, Playwright, ESLint, Prettier.
- **Commands:** `npm run dev`, `npm run build`, `npm run lint`, `npx tsc --noEmit`, `npm test`.
- **Folders:** `AGENTS.md`, `.gitignore`, `docs/`, `.agents/skills/`; app code in `src/` (or `app/`) and `prisma/` once scaffolded.

## Layer 3: Coding Conventions & Security
- **Clean code:** Small typed modules, Prettier-formatted, zero ESLint errors, explicit input/env validation; max **1 feature and 300 changed lines** per step.
- **AI & Auth:** Server-only AI calls. Gemini primary; DeepSeek fallback only on HTTP 429, timeouts, or 5xx for post-extraction text steps. Email OTP: `2 min` expiry, `60 sec` cooldown, `5` max fails, `10 min` lockout `[VERIFY vs. 10m/15m skill draft]`.
- **Secrets & Logs:** Approved env vars only (`DATABASE_URL`, `AUTH_SECRET`, `EMAIL_PROVIDER_API_KEY`, `GEMINI_API_KEY`, `DEEPSEEK_API_KEY`, `RATE_LIMIT_HMAC_SECRET`). Never commit `.env` or log raw PII/CVs/transcripts.

## Layer 4: Boundaries & Permissions
- Run `npm run lint`, `npx tsc --noEmit`, `npm test`, and `npm run build` before marking done.
- Prisma migrations: generate files only; never apply.
- Git: commit only to `feat/<scope>` branches; never push.
- Require explicit human approval for: deleting files, schema changes, production DB commands, and dependencies outside the approved stack. Never push secrets or build outside the PRD.

## Layer 5: Workflow, Definition of Done & Reporting
- **Workflow:** Read context files -> write short scope plan -> work on `feat/<scope>` -> run checks -> report.
- **Done loop:** Scope & security checks pass -> lint, typecheck, and tests pass -> stop without pushing or applying migrations.
- **Reporting:** Report changes, command pass/fail output, open risks, and proposed `AGENTS.md` updates.