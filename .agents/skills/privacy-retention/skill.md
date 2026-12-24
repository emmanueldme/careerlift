# Privacy Retention

## Description
Redact PII, CVs, and transcripts from logs and enforce a 24-hour deletion TTL on raw uploaded media.

## Load When
- Touching logging, storage lifecycles, export payloads, or retention cleanup jobs.

## Skip When
- Doing pure UI copy tweaks or unauthenticated landing-page work.

## Steps
1. Strip or redact emails, phone numbers, raw CV text, photos, and audio transcripts from application, error, and analytics logs.
2. Tag uploaded raw media (photos, audio, source docs) with a 24-hour processing TTL for automated deletion.
3. Keep Markdown exports free of internal debug metadata, tokens, or trace IDs.
4. Scope any cleanup/retention logic to non-destructive draft specs until human approval is granted for destructive jobs.

## Done Checklist
- [ ] Log fixtures contain zero raw CV bodies, transcripts, or secrets.
- [ ] Storage metadata records creation time and 24-hour expiry marker.
- [ ] Export output contains only user-approved CV/cover-letter Markdown.

## Example
An OCR timeout logs `requestId` and `status=504` only—no base64 image, transcript snippet, or candidate email.