# TaskVilla

Android task lists, shared lists and a personal Activity Tracker by **Aniruddha DuttaChowdhury** · **ADChowdhury**.

**Latest source version:** 0.58.41 · **Application ID:** `app.adc.taskvilla`

[Latest published APK](https://github.com/aniruddhaKol/TaskVilla/releases/latest) · [v0.58.41 release notes](docs/releases/v0.58.41.md)

TaskVilla keeps your lists and tasks on the phone, shares chosen lists with other people by email, and tracks recurring personal activities with spending and interval trends. Wood, Stone, Brick and BookShelves themes give it a hand-made look.

## Screenshots

Actual v0.58.35 screens captured on the Android emulator with **test data**, in the Stone theme. Select an image to see it at full resolution.

| Home | Tasks |
| --- | --- |
| <img src="previews/latest/home.png" alt="Home with search, Planned and Favourites, Activity Tracker and My Lists" width="300"> | <img src="previews/latest/tasks.png" alt="Tasks in a shared list with drag handles, stars and attachment marker" width="300"> |

| Task details | Activity Tracker · All |
| --- | --- |
| <img src="previews/latest/task-details.png" alt="Task details with due date, reminder, tags, comments, assignee and files" width="300"> | <img src="previews/latest/activities-all.png" alt="Activity Tracker list with last and next dates and amounts" width="300"> |

| Activity Tracker · Upcoming | Activity Tracker · History |
| --- | --- |
| <img src="previews/latest/activities-upcoming.png" alt="Upcoming activities empty state" width="300"> | <img src="previews/latest/activities-history.png" alt="History of activity entries with edit and delete controls" width="300"> |

| Activity details | Interval Trend |
| --- | --- |
| <img src="previews/latest/activity-details.png" alt="Activity details with summary and entry history" width="300"> | <img src="previews/latest/interval-trend.png" alt="Interval Trend chart with average interval, shortest and longest gaps" width="300"> |

## Features

### 📋 Lists and tasks
- 🗂️ Lists with your own name, emoji icon and banner colour; the full Unicode emoji catalogue is searchable offline.
- ✅ Complete, ⭐ star and ↕️ drag tasks to reorder; lists on Home can be reordered too.
- 🔝 **Latest task on top** per list, or add new tasks at the bottom.
- 📅 Due dates shown as dd-MMM-yyyy, 🏷️ tags, 🔔 reminder preference and 👤 assignee.
- 💬 Notes as a comment thread, newest first, up to 280 characters each.
- 📆 **Planned** and ⭐ **Favourites** boxes on Home collect incomplete tasks across lists.
- 🔍 One search across tasks and lists.
- 📋 Copy a list as plain task names, or as a table (Task Name, Due Date, Tags) for email or Excel.

### 🛡️ Safe editing
- 💾 Leaving a changed task or list form offers **Discard | Save**; nothing is lost by accident.
- 🔴 Required fields are focused with a red border until fixed.
- 🗑️ Deleting a task, list or attachment always asks for confirmation.

### 👥 Sharing and sync
- ✉️ Sign in with an email one-time code: no passwords, one flow for sign-in and registration.
- 🤝 Share a list by email; owners add or remove people, and members can leave a shared list.
- 📥 **Shared with me** shows lists other people shared with you.
- 🔄 Sync now from Settings or pull to refresh; lists and tasks work offline and sync when you choose.
- ⭐ Favourites and Activity Tracker stay personal.

### 📎 Attachments
- ☁️ Attach files through your own Google Drive or Dropbox account; file bytes are not stored on TaskVilla's server.
- 🔢 Up to 10 files of 2 MB each per task; duplicate files in the same task are blocked.
- 📤 Share any attachment to another app; a 📎 paperclip marks tasks with files.

### 🏃 Activity Tracker
- 📝 Record recurring personal activities with date, amount and note, choosing from 110 suggested titles or your own.
- ⏭️ **Next after** 1–365 days calculates the next due date; **Upcoming** lists scheduled and overdue activities.
- 🕘 **History** across all activities, with edit and delete for each entry.
- 💹 **Spent by date** chart with Lowest, Average, Highest and Total for the last 3, 6 or 12 months or all time.
- 📈 **Interval Trend**: days between occurrences with shortest, longest and average gaps.
- 👆 Tap a chart point to read its value; pinch to zoom and drag to pan.
- ↕️ Drag activities to reorder.

### 💾 Export
- 📦 Export all lists, tasks, comments, Activity Tracker data and preferences as **JSON** or **XML** to a location you choose.

### 🎨 Look and feel
- 🪵 Wood, 🪨 Stone, 🧱 Brick and 📚 BookShelves themes with wooden icons and bevelled buttons.
- 📐 Consistent spacing, smooth screen transitions and reduced-motion support.
- 📱 Android 8 and later, portrait only; the phone's status and navigation bars stay untouched.

## Source and build

- `android/`: Java WebView shell, SQLite storage, sign-in/sync integration and the packaged UI in `android/assets/ui/` (open `index.html` for a browser preview).
- `taskvilla-api-contract/`: API contract and JSON Schemas; `supabase/`: SQL migrations, the attachment Edge Function and [Postman tests](supabase/tests/postman/). See [backend deployment notes](docs/backend/supabase-deployment.md).
- Build the APK with `./android/build.ps1` (add `-Bundle` for the AAB) using Android SDK platform 36/build-tools 36.0.0 and a compatible JDK. Keep the original signing key for compatible updates. Signing keys, service keys and provider secrets are not committed.

## Attribution

Roboto Mono is included under the [SIL Open Font License](android/assets/ui/assets/fonts/RobotoMono-OFL.txt). Emoji catalogue data is under the [Unicode License](android/assets/ui/assets/Unicode-LICENSE.txt). Google Drive and Dropbox marks identify the storage providers; they belong to their respective owners and do not imply endorsement. See [third-party notices](THIRD-PARTY-NOTICES.md) for provenance and remaining permissions.

## License

See the [TaskVilla License](LICENSE.md) (PolyForm Noncommercial 1.0.0).
