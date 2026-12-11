# DSH Dashboard

A local-only dashboard home view for Obsidian — open it and see today at a glance: greeting, daily progress, quick links, recently modified notes, bookmarks, a task board and vault stats. No network calls, no build step.

> **The defaults use generic folder names** (`Inbox` / `Projects` / `Journal` / `Attachments` / `Templates` / `Tasks.md`). After installing, point the quick links, sites and “new task file” at paths that actually exist in your vault — a default pointing at a missing note simply does nothing when clicked.

## Screenshots

![Dashboard overview](docs/dashboard.png)

![Task board](docs/task-board.png)

## Features

- **Today bar** — greeting, clock, and a “done X / Y · Z%” progress bar.
- **Quick links** — 8 icon tiles; each one opens a folder, opens a note, or runs any command.
- **Recently modified** — newest first, separators between rows, refreshed in place with a 400 ms debounce so a new edit pushes the oldest row out without a full redraw.
- **Sites** — grouped shortcuts, opened in your system browser.
- **Task board** — scans the whole vault for `- [ ]` / `- [/]` / `- [x]`; the left column is the backlog (scrollable), the right column holds “Doing” and “Done” as two equal-height blocks that scroll independently, 50 items each.
  - Hover a task for “start / back to backlog / done”; a mis-click can be undone from the notice within 6 seconds.
  - On touch devices those buttons are always visible (`@media (hover: none)`).
  - The `+` button adds a task straight from the dashboard and appends it to the file set in settings.
  - Write `[[Some note]]` inside a task and the source tag becomes a link to that note instead of the task file.
- **Vault stats** — notes, tags, words, attachments (30 s cache).
- **Search** — plain text matches file names and content; `#tag` searches tags; `>command` searches the command palette; pinyin initials work (`gzl` → 工作台); `Ctrl/Cmd+K` focuses the box and `Enter` opens full search.

## Installation

### Manual

1. Create `<your vault>/.obsidian/plugins/dsh-dashboard/`.
2. Download `main.js`, `manifest.json` and `styles.css` from the latest release into that folder.
3. Obsidian → Settings → Community plugins → enable **DSH Dashboard**.

### BRAT

Add `Autumn123-sx/obsidian-dsh-dashboard` — BRAT pulls the three files from the release.

## Settings

| Option | Description |
|---|---|
| Open on startup | Show the dashboard after Obsidian launches |
| Search note content | Turn off to match file names only (cheaper) |
| Quick links / Sites / Cards | Three visual editors: `↑ ↓` to reorder, `×` to hide, a dropdown to add cards |
| Excluded from recent | One per line: a folder name excludes the whole folder, a file name excludes that note |
| New task file | Where tasks added with `+` are appended |

Settings live in `data.json` inside the plugin folder (gitignored, never committed).

### Defaults

| Option | Default |
|---|---|
| Quick links | Inbox `Inbox` / Projects `Projects` / Journal `Journal` / Attachments `Attachments` / Templates `Templates` / Tasks `Tasks.md` / Search (command) / Settings (command) |
| Sites | Reference: MDN, Wikipedia, Obsidian Help · Tools: GitHub, Obsidian Forum, Markdown Guide · Learning: 中国大学 MOOC, 学堂在线, OI Wiki |
| Excluded from recent | `Attachments`, `Templates` |
| New task file | `Inbox.md` |

Only “Open on startup” is off by default; everything else can be changed in settings.

## Commands

- `DSH Dashboard: 打开工作台` — open the dashboard
- `DSH Dashboard: 选中的任务开始做` / `退回待办` — start the selected task / send it back to the backlog

Click a task in the dashboard first (it gets highlighted), then run the command.

## Known limitations

- The default folder names are generic examples; if your vault uses a different structure, change them in settings.
- `>command` search reads `app.commands`, which Obsidian does not expose in its public API. If that ever changes, only that branch of search goes quiet — nothing else breaks.
- Task scanning is a full scan on every recompute: measured ~1 ms for 1,000 notes / 1.8 MB, with no incremental index.
- The UI text is Chinese only (no i18n yet).

## Development

There is no build step — `main.js` in this repository *is* the runtime code (CommonJS, `require("obsidian")`).
After editing, run `obsidian reload` (or reload the plugin); anything under `.obsidian/plugins/dsh-dashboard/` needs a reload to take effect.

## License

MIT

## Credits

The card-grid layout is inspired by [Home Pages](https://github.com/jepicaju862-lab/home-pages) by *and* (GPL-3.0).
No code is shared — the two plugins have zero overlapping source windows and zero shared CSS selectors, and every
class name here uses the `.dsh-` prefix. Only the idea of a 12-column card dashboard was borrowed.
