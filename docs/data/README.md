# Docs data

One JSON file per app holds the text that the docs pages show.

To add an app:

1. Copy an existing file, for example `files.json`, to `website/docs/data/<id>.json`.
2. Set `id` (lowercase, no spaces), `name`, `shortDescription`, `version`, `size`,
   `sizeBytes`, `sizeKind` (`installer` or `ZIP`), `platform`, `source`, `guide`
   (`firstStart`, `basicJob`, `tasks`), `groups` (each item has `name`, `what`,
   `how`, and optional `setting`, `status`, `note`), and `history` (dated
   entries with `date`, `version`, `title`, `summary` and optional `points`).
3. Run `node tools/build-docs.mjs` from the repository root. It writes
   `website/docs/<id>.html` with the app's own history, rebuilds
   `website/docs/index.html`, rebuilds `website/updates.html` from every app's
   history, and updates `website/assets/docs-data.js` for the search box.
4. Open `website/index.html` and add a docs link for the app in the app list.

The generator places apps in this order: `launcher`, `browser`, `files`, `notes`,
`editor`, `video`, then any new app by file name. Add `"order": 7` to the JSON
to set the position yourself.
