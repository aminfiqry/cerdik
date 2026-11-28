# CERDIK! v1.0

CERDIK! is a free, static learning app for Malaysian primary pupils. It runs on Netlify or any static HTTPS host and uses no paid API, ads, account, or server database.

## Deploy to Netlify

1. Extract the ZIP.
2. In Netlify, choose **Add new site → Deploy manually** (or open the existing site's deploy page).
3. Upload the contents of the `cerdik-v1.0` folder. `index.html` must be at the published root.
4. Open the deployed HTTPS URL, choose a year and subject, then answer a practice session.
5. To install on iPad, open the HTTPS URL in Safari and use **Share → Add to Home Screen**.

No build command or environment variables are needed. The application works as a static site. Its service worker caches app files for use offline after the first successful load.

## Data and privacy

- Progress is kept in `localStorage` on the current browser and site origin.
- The existing v0.4 progress object (`xp`, `stars`, `played`, `last`) is read and migrated in place on first launch.
- Profiles are local-only and limited to four. A profile name is a nickname; do not enter a full name or other personal detail.
- Use **Eksport kemajuan** to save a JSON backup. The app does not upload progress anywhere.
- Do not clear site data if you need the existing progress. A different browser, device, or site origin has a separate progress store.

## Subjects and content

The selector exposes Mathematics and Bahasa Melayu in Years 1–6, English, Science, Pendidikan Islam, and Arabic in Years 1–6, and History and RBT in Years 4–6. Counts and documented limits are in `QUESTION_BANK_REPORT.md`; curriculum status is in `CURRICULUM_ALIGNMENT.md`.

This package is a working app release, not a claim that all DSKP content or the 3,000-question target has been completed. Most newly added subjects are a small, unverified pilot bank. Read the on-screen content-status notice and the reports before using it as a curriculum-complete resource.

## Files

- `index.html`, `app.js`: responsive interface and application logic.
- `math-year1.js`, `extra.js`, `bm.js`, `legacy-bm.js`: preserved v0.4 question banks.
- `content.js`: small subject pilot banks, explicitly marked unverified.
- `sw.js`, `manifest.webmanifest`, `icon.svg`: offline/PWA support.
- `CHANGELOG.md`: changes from v0.4.
- `QUESTION_BANK_REPORT.md`, `CURRICULUM_ALIGNMENT.md`, `QA_REPORT.md`: counts, limits, alignment, and checks.

