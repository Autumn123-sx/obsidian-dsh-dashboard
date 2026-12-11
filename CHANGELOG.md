# Changelog

## 0.1.1 — 2026-12-11

- Defaults now use generic folder names: `Inbox` / `Projects` / `Journal` / `Attachments` / `Templates` / `Tasks.md`; two new tiles — Search and Settings — bring the quick links to 8.
- Default sites replaced with 9 neutral ones across three groups: Reference / Tools / Learning.
- "Recently modified" excludes `Attachments` and `Templates` by default; the new-task file defaults to `Inbox.md`.
- README gained a Defaults table; both screenshots re-shot against a demo vault.
- Defaults only — existing users' `data.json` is untouched.

## 0.1.0 — 2026-12-11

First release.

- Six-card layout — today bar, quick links, recently modified, sites, task board, vault stats — on a responsive 12-column grid.
- Task board: scans the vault for `- [ ]` / `- [/]` / `- [x]`; scrollable backlog, plus Doing and Done as two equal-height blocks that scroll independently, 50 items each.
- A task can link to a note with `[[Some note]]`; hover actions (start / back to backlog / done), with a 6-second undo on the notice.
- Hover buttons stay visible on touch devices.
- A `+` button adds tasks straight from the dashboard into a configurable file.
- Search: file names and content, `#tag`, `>command`, pinyin initials; `Ctrl/Cmd+K` to focus.
- Visual editors for quick links, sites and cards (reorder / hide); recently-modified supports folder and file exclusions.
- Vault stats cached for 30 s; a full task scan of 1,000 notes takes about 1 ms.
