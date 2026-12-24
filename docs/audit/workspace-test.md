What is this project,
answer:CareerLift is a web-first AI CV/cover-letter coach for Nigerian graduates (turns raw text/photo/voice input into ATS-ready, non-fabricated Markdown CVs and cover letters). It’s currently in the planning/docs stage (no app code scaffolded yet): product spec in docs/careerlift-prd-v0.3.md, agent rules in agent.md, and supporting audits/skills under docs/audit/ and .agents/skills/.

what is missing before you
can build it?
answer: No scaffold: no package.json/Next.js+TS app, src or app/, Prisma schema/migrations, tests, or .env.example (repo is docs-only).
- Unresolved specs: confirm [VERIFY] stack/auth items in agent.md:11-16 and PRD open questions/assumptions in docs/careerlift-prd-v0.3.md:47-51 (STT provider, 24h media TTL/NDPA, quota/billing).
- Missing runtime inputs: chosen MVP slice + acceptance criteria, PostgreSQL, and provisioned secrets/keys (DB, auth, email, Gemini/DeepSeek, STT/rate-limit).