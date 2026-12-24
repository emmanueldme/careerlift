# CareerLift — Conflict Audit (`docs/audit/conflict-audit.md`)

## Scope & Rules
- Audits conflicts across the CareerLift documentation set (`agent.md`, `careerlift-prd-v0.2.md.md`, `docs/careerlift-prd-v0.3.md`, and prior thread skill/debate artifacts).
- No code, SQL, or database schema/tables.
- Every unresolved mismatch is tagged with severity (`CRITICAL`, `HIGH`, `MEDIUM`, `LOW`) and owner.

---

## Conflict Ledger

| ID | Severity | Area | Conflicting Sources & Values | Canonical Target | Required Action |
| --- | --- | --- | --- | --- | --- |
| C-01 | CRITICAL | Root agent filename | `agent.md` vs. `AGENTS.md` (and PRD cross-references pointing to `agent.md`) | `AGENTS.md` | Retire duplicate `agent.md` after human confirmation; update all links. |
| C-02 | CRITICAL | Email-code OTP expiry | `2 min` (`agent.md`) vs. omitted (`careerlift-prd-v0.2.md.md`) vs. `10 min` (earlier skill draft) | `AGENTS.md` | Confirm single expiry value (`2 min` or `10 min`) and remove duplicate numbers from skills. |
| C-03 | CRITICAL | Email-code lockout duration | `10 min` (`agent.md`) vs. `15 min` (earlier skill draft) | `AGENTS.md` | Confirm single lockout duration (`10 min` or `15 min`) before auth implementation. |
| C-04 | HIGH | PRD version & filename | `0.2` / `careerlift-prd-v0.2.md.md` vs. `0.3` / `docs/careerlift-prd-v0.3.md` | `docs/careerlift-prd-v0.3.md` | Standardise all references on `v0.3` and remove stale `v0.2` file/links. |
| C-05 | HIGH | Toolchain version strings | `Node.js 1.24` and `TypeScript 7` (unverified in `agent.md`) vs. unversioned in PRD | `AGENTS.md` | Verify local Node.js, Next.js, TypeScript, and Prisma versions in workspace test log. |
| C-06 | MEDIUM | Skills directory path | `agents/skills/<skill-name>/skill.md` (`agent.md` & PRD) vs. `.agents/skills/<skill-name>/skill.md` (skill audit) | `.agents/skills/` | Pick one directory path and update context maps to match disk. |
| C-07 | LOW | Duplicate AI routing prose | Both PRD and `agent.md` spell out Gemini primary + DeepSeek post-extraction fallback on 429/timeout/5xx | `AGENTS.md` | Keep routing mechanics in `AGENTS.md`; keep PRD Layer 4 limited to stack/model summary and link. |

---

## Resolution Notes
- **Ownership Rule:** The PRD owns **WHAT** and **WHY**; `AGENTS.md` owns **HOW** to behave while building.
- **Verification Gate:** Do not start scaffolding or database migrations until `C-01`, `C-02`, `C-03`, and `C-05` are confirmed by the project owner[cite: 1, 2].