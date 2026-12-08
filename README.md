# TaskVilla

Android task lists, shared tasks and personal Activity Tracker by **Aniruddha DuttaChowdhury** (ADChowdhury).

Current release: **v0.58.35** (versionCode 111). Package: `app.adc.taskvilla`.

[Download APK](https://github.com/aniruddhaKol/TaskVilla/releases/tag/v0.58.35)

## Screenshots

Screenshots captured from TaskVilla v0.58.35 on the Android emulator, 8 December 2026.

| Home | Tasks | Task details |
| --- | --- | --- |
| <img src="previews/latest/home.png" width="230" alt="TaskVilla home"> | <img src="previews/latest/tasks.png" width="230" alt="Tasks in a list"> | <img src="previews/latest/task-details.png" width="230" alt="Task details"> |

| Activities — All | Activities — Upcoming | Activities — History |
| --- | --- | --- |
| <img src="previews/latest/activities-all.png" width="230" alt="Activity Tracker All"> | <img src="previews/latest/activities-upcoming.png" width="230" alt="Activity Tracker Upcoming empty state"> | <img src="previews/latest/activities-history.png" width="230" alt="Activity Tracker History"> |

| Activity details | Interval Trend |
| --- | --- |
| <img src="previews/latest/activity-details.png" width="230" alt="Activity details with history"> | <img src="previews/latest/interval-trend.png" width="230" alt="Activity Interval Trend chart"> |

## Source layout

- `android/`: Java WebView shell, SQLite persistence, authentication/sync integration and packaged UI.
- `android/assets/ui/`: canonical UI source, packaged directly into Android and usable for browser preview.
- `taskvilla-api-contract/`: provider-neutral API contract, JSON Schemas, SQL migrations and API documentation.
- `supabase/functions/`: TaskVilla cloud attachment Edge Function source. Database functions, RLS, indexes and grants are retained in the SQL migrations.
- `docs/releases/`: release notes.

Tasks work locally; Supabase provides email OTP/session handling, sync and sharing. Activity Tracker and favourites are personal. Cloud attachments use the connected Google Drive or Dropbox account.

## Build

Requires Android SDK platform 36/build-tools 36.0.0 and a compatible JDK. Set `JAVA_HOME`, `SIGNING_KEYSTORE`, `SIGNING_ALIAS`, `SIGNING_STORE_PASSWORD` and `SIGNING_KEY_PASSWORD`, then run `./android/build.ps1`. Keep the original signing key for compatible updates. The published APK was copied from the existing signed local build without rebuilding.

## Backend

SQL source is in `supabase/migrations/`; the attachment gateway is `supabase/functions/taskvilla-attachments/index.ts`. Connector credentials, service keys, encryption keys, session tokens and signing material are not committed. Configure required secrets in Supabase's server-side environment, as referenced by the function source. Do not put provider client secrets in Android code.

Open `android/assets/ui/index.html` for the UI preview. See [latest release notes](docs/releases/v0.58.35.md). Third-party attribution remains with the assets and in THIRD-PARTY-NOTICES.md.

Backend deployment notes: [docs/backend](docs/backend/supabase-deployment.md). Postman: [supabase/tests/postman](supabase/tests/postman/). The root API contract is canonical; Android reads `api-config.xml`, not the duplicate contract assets. `android/assets/ui/` is the single canonical UI source; no duplicate UI directory or synchronization step is required.
