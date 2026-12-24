# Multimodal Intake

## Description
Validate and prepare client-side CV photos and 60-second voice notes for 2GB RAM Android devices while preventing quota burn on unreadable or empty inputs.

## Load When
- Building or testing photo uploads, audio recording/conversion, or quota-refund guards on bad media.

## Skip When
- Modifying auth emails, cover-letter tone prompts, or database migrations.

## Steps
1. Compress images client-side to JPG, PNG, or WEBP (max 2 MB, max width 2,000 px) before upload; reject oversized or unsupported files with actionable guidance.
2. Cap voice recordings at 60 seconds; attempt WebM-to-OGG/MP3 conversion before upload with graceful fallback to bounded browser-native/server normalization on low-RAM devices.
3. Run quality gates for blurry photos and silent/empty/0-second recordings.
4. On rejection, abort AI billable metering so the 3/day quota is not decremented.

## Done Checklist
- [ ] Oversized images and >60s audio are blocked before billable AI calls.
- [ ] Low-RAM fallback handles unsupported client audio encoders without crashing.
- [ ] Blurry photo and empty recording tests confirm zero quota consumption.

## Example
A 3.5 MB camera photo is compressed to 1.4 MB at 1,800 px wide; a silent 4s clip is rejected with a re-record prompt and `quotaUsed` unchanged.