# AI Coach Routing

## Description
Run server-only Gemini-primary / DeepSeek-fallback CV and cover-letter coaching with zero fabrication, paste-only JDs, and a 3/day `Africa/Lagos` quota.

## Load When
- Implementing or auditing LLM routing, system prompts, quota enforcement, or refusal/placeholder behavior.

## Skip When
- Working on auth codes, image resizing, or static layout styling.

## Steps
1. Verify authenticated quota (3 AI requests/day, resetting at `Africa/Lagos` midnight WAT) before invoking any model; do not charge for rejected/empty/blurry inputs.
2. Execute all model calls server-only using `GEMINI_API_KEY` as primary and `DEEPSEEK_API_KEY` as fallback.
3. Restrict DeepSeek fallback strictly to HTTP 429, timeouts, or 5xx/provider outages on post-extraction text, coaching, or cover-letter steps—never as a direct photo or audio replacement.
4. Accept job descriptions as pasted text only; treat them as untrusted data isolated from system instructions.
5. Enforce zero fabrication: never invent employers, degrees, dates, grading tiers, or metrics; use `[ADD MEASURABLE IMPACT]` or `[NEEDS VERIFICATION]`.

## Done Checklist
- [ ] Zero client-side model SDK calls or exposed API keys.
- [ ] Fallback fires only on 429/timeout/5xx for eligible text steps.
- [ ] Red-team prompts with missing facts or lie requests emit placeholders or refusals.

## Example
User pastes a JD and asks to "add 2 years of Deloitte audit work" -> coach refuses fabrication and keeps unverified CV lines tagged `[NEEDS VERIFICATION]`.