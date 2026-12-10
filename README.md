# Valor Quest

Habits, faith and growth with Celine, Isaac and Oakley. A private installable web app (PWA) for iPhone.
Plain HTML, CSS and JavaScript. No build step, no accounts, no server.

## Files
- `index.html`: the page shell, icons and install settings
- `app.js`: all the app logic and content (quests, verses, cycle guide, workouts, meals, Isaac, Oakley, letters, backup)
- `styles.css`: the design
- `manifest.webmanifest`: app name, colors and icons
- `sw.js`: offline support and update handling. Bump `VERSION` whenever artwork or icons change.
- `celine-01.webp` to `celine-16.webp`: Celine's 16 stages (level 1 to level 18)
- `oakley.webp`, `isaac.webp` (round photo), `scene-*.webp` (Isaac tab banners)
- `icon-180.png`, `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`: Home Screen icons
- `robots.txt` and a noindex tag ask search engines not to list the app

All files sit in one folder on purpose, so they can be uploaded from a phone.

## Publish (GitHub Pages, free)
1. Sign in at github.com, then New repository (name it `valor-quest`, set it to Public).
2. Add file, Upload files, choose every file from this folder, then Commit changes.
3. Settings, Pages, Source: Deploy from a branch, Branch: main, folder: / (root), Save.
4. Your address will be `https://YOUR-USERNAME.github.io/valor-quest/` after a minute or two.

## Update later
1. Get the changed files from Claude.
2. In the repository, Add file, Upload files, choose only the changed files (and `sw.js`), then Commit changes.
3. Wait about a minute. Open the app twice if you do not see the change right away.
Same address and same saved data, because your data belongs to the address, not to the files.

## Where your data lives
- Progress, quests, notes, call log, barn log and letters are saved in `localStorage` on your phone, in the Home Screen app, under the key `valorquest2`.
- Nothing is uploaded anywhere. The published files contain no personal data and no letters.
- The Home Screen app and Safari keep separate storage, and a different web address means separate storage. Use Evolve, Backup and restore to move data.
- Deleting the app or clearing website data erases it. Make a backup now and then.

## Safe-update rules (for whoever edits the code)
- Keep the storage key `valorquest2` and the address the same.
- Only add new fields with defaults in `fresh()`. Never rename or remove saved fields without a migration.
- Bump `APP_V` in `app.js` and `VERSION` in `sw.js` on each release.
- Never put personal text in these files. Letters are written inside the app and stay on the device.
