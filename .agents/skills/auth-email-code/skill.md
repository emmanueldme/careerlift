# Auth Email Code

## Description
Enforce passwordless 6-digit email verification code sign-in, resend cooldowns, and failed-attempt lockouts for CareerLift.

## Load When
- Implementing or testing email-code request, verification, resend cooldown, or lockout flows.

## Skip When
- Editing CV coaching prompts, media compression, or Markdown export UI.

## Steps
1. Issue a 6-digit one-time code tied to the normalized email address using `AUTH_SECRET` / HMAC hashing; never store plaintext codes or passwords.
2. Enforce a 60-second resend cooldown per email/session before sending another code.
3. Expire codes after 10 minutes (note: reconcile with `agent.md` 2-minute rule before shipping).
4. Track failed verification attempts and lock sign-in for 15 minutes after 5 consecutive failures (reconcile with `agent.md` 10-minute lockout before shipping).
5. Rate-limit auth endpoints with `RATE_LIMIT_HMAC_SECRET` and send mail strictly server-side via `EMAIL_PROVIDER_API_KEY`.

## Done Checklist
- [ ] Codes are single-use, hashed at rest, and expire on schedule.
- [ ] Resend cooldown and 5-strike lockout return explicit retry/lockout responses.
- [ ] Automated tests cover valid login, expired code, resend throttle, and lockout.

## Example
`POST /api/auth/verify` with 5 wrong codes returns `429` with a 15-minute lockout window; valid 6th attempt is rejected until lockout clears.