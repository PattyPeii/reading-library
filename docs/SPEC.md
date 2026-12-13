# Reading Library spec

## Product
A static, read-only reading library. Notes and merged topic pages are Markdown files in this repo. On every push to `main`, a GitHub Actions workflow builds a React + Vite + TypeScript site and deploys it to GitHub Pages.

The layout, tokens, copy, dark mode, mobile behavior and print rules follow `docs/prototype.html`. The prototype's server- and LLM-dependent features are **out of scope**: upload, drag-drop, automatic sorting and writing, live streaming, Rewrite page, Move to…, Remove, busy/"Writing…" states, the truncated notice, and Claude error toasts. The site never calls an AI model, and neither does the build.

## Content format
```
content/
  notes/<any-name>.md        raw notes, flat folder, filenames unique. Only their `tags:` frontmatter is ever edited
  topics/<tag>.md            one merged article per tag; the filename (without .md) is the tag and the slug
  digests/<note-name>.md     a readable English version of one note, in the topic page format
```
Notes may be `.md`, `.markdown` or `.txt`.

Note file (the frontmatter is optional; a note without `tags` is "untagged"):
```md
---
tags: [http-caching, cdn]   # each tag is a topic; a note can have several
---
Raw note text…
```
- A tag is lowercase words joined by hyphens (`^[a-z0-9]+(-[a-z0-9]+)*$`).
- The site shows notes without their frontmatter; tags are shown as chips.

Topic file:
```md
---
title: How HTTP caching works
summary: One sentence saying what the page covers.
updated: 2026-11-23
takeaways:          # 3-5 key points, inline Markdown
  - Caches decide freshness from **Cache-Control**.
sources:            # the notes tagged with this topic's filename, numbered 1..n in this order
  - caching-notes.md
  - cdn-reading.md
---
## Cache headers [[1,2]]
...
```
- `title` and `sources` are required. `summary`, `updated` (YYYY-MM-DD) and `takeaways` are optional, but a page without takeaways gets a warning.
- `sources` lists every note tagged with the topic's tag. Each page uses only the parts of its notes that fit the tag, so one note can feed several pages.
- Body rules (from the prototype's synthesize prompt):
  - Use `##` for sections and `###` for subsections. No `#` heading in the body.
  - Every `##` and `###` heading ends with `[[n,…]]`, pointing at positions in `sources`.
  - Never mention notes, files or the author in the text.
  - Each `##` section starts with a one-sentence `> [!SUMMARY]`.
  - Callouts: `> [!DEFINITION]`, `> [!NUMBERS]`, `> [!WARNING]`, `> [!EXAMPLE]` (each line starts with `>`). Other kinds are left as plain blockquotes and get a warning.
  - Flows: a ` ```flow ` block, one step per line as `Step | caption`; a line ending in `:` starts a labeled row.
Digest file (a note's readable version; the note itself is never changed):
```md
---
note: caching-notes.md   # the note this rewrites; required
title: Short, specific title
summary: One sentence saying what the note covers.
updated: 2026-12-13
takeaways:
  - Caches decide freshness from **Cache-Control**.
---
## Cache headers

> [!SUMMARY] One sentence.
...
```
- `note` and `title` are required; at most one digest per note. The filename is the note's name without its extension, plus `.md`.
- The body follows the topic body rules (sections, `[!SUMMARY]` lines, callouts, flows) except that headings carry no `[[n]]` markers. It covers the whole note in English, keeping every substantive idea, fact, number, example and link, translated where needed.

- A note's "added" date is the date of the git commit that added it. The build reads it with `git log --diff-filter=A`; if git history is unavailable the date is null.

## Build-time validation
This runs as `npm run check` and also as part of `npm run build`.

The build **fails** when:
- a topic is missing `title` or `sources`, or has malformed frontmatter;
- a source isn't found in `content/notes/`, or doesn't carry the topic's tag;
- a note is listed twice in the same topic;
- a note's frontmatter is malformed, or a tag isn't lowercase words joined by hyphens;
- `updated` is present but not YYYY-MM-DD;
- a digest is missing `note` or `title`, points at a note that doesn't exist, or is the second digest for the same note;
- a `[[n]]` marker is out of range (n < 1 or n > number of sources).

The build **warns**, listing filenames, when:
- a note has no tags ("untagged note");
- a tag has no topic page yet ("no topic page for tag");
- a note carries a topic's tag but isn't in its `sources`, or was added in a commit newer than the topic's `updated` date ("notes changed since this page was written");

- a note has no digest ("no readable version"), or was added in a commit newer than its digest's `updated` date;
- a `##`/`###` heading has no `[[n]]` marker, or the body has a `#` heading;
- a topic or digest has no `takeaways`, or the body uses an unknown callout kind; a digest has `[[n]]` markers.

Together these warnings are the to-do list for the next Claude Code session.

## Site features
- **Sidebar:**
  - "N topics from M notes" count
  - "Find a topic" search over title and summary
  - topic list sorted by `updated` desc, showing "N notes, updated <date>"
  - a Download all link
- **Article:**
  - title with the highlight mark, and the summary as an italic lede
  - body rendered by `marked` + `DOMPurify`
  - heading markers turned into "From a.md, c.md" lines, which are hidden in print
- **Theme** (a change from the prototype's colors; its layout and print rules still apply): a hologram palette with light (pearl) and dark (deep-space) modes, following the system setting. Tokens `--h1`..`--h4` make up an iridescent foil gradient (`--holo`) used for accents. Print stays black on white.
- **Dithered scenes** (an addition to the prototype): every topic gets a seeded 1-bit landscape (sky, sun or moon, layered hills) made with 8×8 Bayer ordered dithering in `src/lib/dither.ts`. It's generated from the slug with no image files or fetches, and drawn as an SVG mask filled with the `--holo` foil (slowly shifting; static when reduced motion is set) so it follows light and dark mode. It appears as a banner at the top of the article sheet, a 40px tile beside each sidebar topic, and a larger scene in the "Pick a topic" / "Pick a note" empty state. Scenes are decorative (`aria-hidden`), hidden in print and left out of downloads.
- **Article layout:** a header with a "Topic" label, the title, the summary and meta chips (notes, updated, minutes to read, sections; screen only). Then a "Contents" block listing every `##` and `###` heading, numbered 1, 1.1, …, with links that scroll to the heading (the hash route is kept). Contents is printed. Each `##` starts a numbered section separated by a rule; `###` has a left accent bar.
- **Fast reading:**
  - a "Key takeaways" box under the header (printed);
  - section summaries as an "In short" line, and callouts with an icon and label per kind (definition, key numbers, watch out, example), drawn with inline SVG masks in the theme colors (printed in black and white without icons);
  - flow blocks as numbered step boxes joined by arrows, stacked vertically on mobile (printed);
  - the Contents block shows reading minutes per `##` section (screen only);
  - a reading progress bar under the toolbar, and live contents that highlight the current section: a sticky rail beside the article at 1320px and wider, otherwise a Contents button in the toolbar that opens it as a popover (Escape closes it). Neither is printed.
- **Tags:** the article header shows the topic's tag as a `#tag` chip.
- **Notes tab:** the sidebar has Topics and Notes tabs. Notes lists every file in `content/notes/` (untagged ones included) with its digest title (and filename) when it has one, else the filename, its added date and `#tag` chips (or "Untagged"); "Find a note" filters by filename or digest title. A note opens at `#/n/<file>`. When it has a digest, the page opens on the **Readable** version, laid out like a topic page (banner, "Source note" label, title, summary, chips for the filename, tags, added date, minutes and sections, key takeaways, contents, live contents and progress bar). A Readable / Original toggle switches to the **Original** view: the filename, its tags (each linking to its topic page when one exists) and added date, and the content rendered as Markdown with a Rendered / Plain text toggle (`.txt` notes are always plain). Notes without a digest show only the original. Note names in the sources panel link here. Empty states: "No notes yet", "No notes match.", "Pick a note".
- **Sources panel:** "Built from N notes (not printed)". Each note shows its name, added date, and a View/Hide toggle for the raw text.
- **Toolbar:** Topics back button (mobile only), Print, and Download HTML. Both downloads are built in the browser as a Blob using the prototype's `PRINT_CSS`. Download all sorts topics by title and adds a TOC and page breaks. Downloads strip the `[[n]]` markers.
- **Empty states:**
  - Sidebar with no topics: "No topics yet"
  - Main area with no topic selected: "Pick a topic"
  - Search with no hits: "No topics match."
- **Routing:** hash routes (`#/t/<slug>` for topics, `#/n/<file>` for notes) so deep links work on GitHub Pages, and Vite `base: './'` so the repo name doesn't matter.

## Adding notes (Claude Code workflow)
The project skill `.claude/skills/add-notes/SKILL.md` holds the prototype's classify and synthesize rules. Steps:
1. The user commits or copies new notes into `content/notes/`.
2. In a Claude Code session, the user asks to add or tag the notes. Claude runs `npm run check` to list untagged notes, tags without a page, and stale pages.
3. Claude tags each note with every existing tag whose subject it covers substantially, adding a new tag only when part of the note fits none. Tags go in the note's frontmatter.
4. Claude writes or rewrites the page for each affected tag from the relevant parts of all its notes, and sets `updated` to today.
5. Claude writes a digest (readable version) for each new note.
6. Claude runs `npm run check` and stops so the user can review and commit.

Retagging or removing a note is done the same way, by asking in a session. The site has no editing UI.

## Implementation plan

### Phase 1: Content pipeline
Project scaffold, content format, loader and validator, the add-notes skill, and tests.

Done when:
1. `npm test` (vitest) passes.
2. `npm run check` passes on valid fixtures and fails with a clear message on each invalid fixture.
3. The loader outputs a typed library (topics + notes + dates) from `content/`.
4. The skill file exists and covers both prompt rule sets.

### Phase 2: Reading UI
Everything under Site features except downloads.

Done when:
- it matches the prototype at desktop and 375px widths, in light and dark;
- print preview hides the chrome and the source lines;
- deep links (`#/t/<slug>`) open the right topic.

### Phase 3: Export and deploy
Download HTML and Download all, the GitHub Pages workflow (`actions/deploy-pages`, with `fetch-depth: 0` so dates work), and a README covering setup and enabling Pages.

Done when:
- downloaded HTML has no `[[n]]` markers;
- a push to `main` deploys and the live URL works, deep links included.
