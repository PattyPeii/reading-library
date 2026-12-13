---
name: add-notes
description: Tag new reading notes in content/notes and write or update the merged English topic page for each tag in content/topics. Use when the user asks to add, tag, sort, organize, merge, retag or remove notes, rewrite a topic page, or fix untagged-note / missing-page / stale-page warnings from npm run check.
---

# Add notes to the Reading Library

The site is static. A topic page exists only if a file in `content/topics/` describes it. Your job is to produce those files from the raw notes, following the rules below. These rules are carried over from the classify and synthesize prompts in `docs/prototype.html`. The format is defined in `docs/SPEC.md`.

## 1. Find the work
Run `npm run check`. Then:
- **Untagged notes** are the notes to tag.
- **No topic page for tag** lists tags that need a new page.
- **Notes changed since this page was written** are the pages to rewrite (a newly tagged note isn't in `sources` yet, or a note was added after `updated`).
- **No readable version** lists notes that need a digest (step 4); **note changed since this readable version was written** lists digests to rewrite.
- **Errors** must be fixed before anything else.

If the user named specific notes or a topic, work on those only.

Don't edit, rename or delete files in `content/notes/` except to add or change the `tags:` frontmatter, and only as part of this workflow. Leave the note text itself alone. Notes are the user's originals.

## 2. Tag notes (classify rules)
A tag is a topic: every tag has exactly one page, `content/topics/<tag>.md`, merged from every note carrying that tag. A note usually has several tags, because one note can cover several subjects.

For each new note, read it and compare it with every existing tag's page (`title` and `summary`, and its sources if that's unclear).
- Give the note every existing tag whose subject it covers substantially, so that its material would read naturally as part of that page. A passing mention isn't enough.
- Prefer existing tags. Add a new tag only when a substantial part of the note fits none of them. New notes about the same new subject share one new tag.
- Tags are short, broad and in English: lowercase words joined by hyphens (`ai-strategy`, `mlops`), the same form as `slug()` in `src/lib/markdown.ts`. Aim for subjects that several notes will share, not one tag per note.
- Write the tags at the very top of the note as YAML frontmatter, existing order first, then new ones:
  ```md
  ---
  tags: [ai-strategy, mlops]
  ---
  ```
  If the note already has frontmatter, add or update only the `tags` key.

Before writing pages, tell the user each note's tags in one short list, and which tags are new. If a tag is a genuine judgment call, say so.

## 3. Write each affected topic page (synthesize rules)
The page for tag `x` is `content/topics/x.md`, and its `sources` are exactly the notes tagged `x`. Write it from all of them (existing plus new), not only the new note. Order `sources` with existing sources first, in their current order, then new notes. This keeps old `[[n]]` numbers stable.

Use only the parts of each note that belong to this tag's subject. The rest of the note goes on its other tags' pages. Across all of a note's tags, every substantive part of the note should land on at least one page; repeat material on two pages only where both need it to make sense.

How to write it:
- Turn the notes into a single well-organized article in English that reads smoothly from start to finish.
- Rewrite and reorganize; don't stitch notes end to end. Merge overlapping points and remove repetition.
- Keep every substantive idea, fact, number, definition, example and reference from the parts of the notes you use. Don't add facts that aren't in the notes.
- Where notes disagree, say so in the text.
- Translate any non-English content into English, keeping proper names and technical terms accurate.
- Use Markdown: `##` for sections, `###` for subsections, and lists, tables and code blocks only where they help. No `#` heading in the body; the title comes from frontmatter.
- Make the page fast to read:
  - **Takeaways:** 3 to 5 short sentences in the `takeaways` frontmatter list, the most important points of the whole page. Bold the key term in each. Inline Markdown only.
  - **Section summary:** right after every `##` heading, one sentence saying what the section concludes: `> [!SUMMARY] One sentence.`
  - **Callouts**, used sparingly (about one per section at most) and only around material already in the text: `> [!DEFINITION]` for a key definition, `> [!NUMBERS]` for a cluster of key figures, `> [!WARNING]` for a pitfall or risk, `> [!EXAMPLE]` for a case study or worked example. Each line of the callout starts with `>`.
  - **Flows:** turn any sequence of steps, stages or a pipeline into a flow block instead of ASCII art. One step per line, `Step | optional caption`; a line ending with `:` starts a labeled row (for before/after comparisons):
    ````md
    ```flow
    Traditional:
    Implementation | 1-3 weeks
    Review
    AI-driven:
    AI implementation | minutes or hours
    Review
    ```
    ````
  - Keep paragraphs short and put the key term in bold the first time it appears.
- End every `##` and `###` heading line with the numbers of the notes that section draws on, in double brackets, for example `## How caching works [[1,3]]`. The numbers are 1-based positions in `sources`.
- Don't mention notes, files or the author in the article text.

File format:
```md
---
title: <short, specific title for the tag's subject>
summary: <one sentence saying what the page covers>
updated: <today, YYYY-MM-DD>
takeaways:
  - "<key point with the **key term** in bold>"
sources:
  - first-note.md
  - second-note.md
---
## First section [[1,2]]

> [!SUMMARY] What this section concludes, in one sentence.

...
```

## 4. Write each note's readable version (digest)
Every note also gets a readable English version at `content/digests/<note name without extension>.md`. It is the whole note, made easy to read; the note file itself stays untouched.

- Cover the entire note, not just the parts used on one topic page. Keep every substantive idea, fact, number, definition, example, name and link. Don't add facts that aren't in the note.
- Write in English. Translate non-English notes, keeping proper names and technical terms accurate.
- Follow the note's own structure where it works, but rewrite and reorganize for clarity: merge repetition, turn long runs of text into short paragraphs, lists or tables.
- Use the same reading aids and body rules as topic pages (section 3): `takeaways`, a `> [!SUMMARY]` line after every `##`, sparing callouts, flow blocks instead of ASCII diagrams, bold key terms, no `#` heading. Headings carry **no** `[[n]]` markers.
- Don't mention "the note", the file or the author in the text. Name the original source (a book, paper or post) where the note does.
- If the note has gaps (for example symbols lost in copying), leave them out rather than guess.

File format:
```md
---
note: <note filename, exactly as in content/notes>
title: <short, specific title for what the note covers>
summary: <one sentence saying what the note covers>
updated: <today, YYYY-MM-DD>
takeaways:
  - "<key point with the **key term** in bold>"
---
## First section

> [!SUMMARY] What this section concludes, in one sentence.

...
```

When a note is retagged, its digest doesn't change. When a note is deleted, delete its digest too.

## 5. Retagging or removing a note
- **Add a tag:** add it to the note's `tags`, add the note to that tag's page `sources` (or create the page), and rewrite the page.
- **Remove a tag:** take it out of the note's `tags` and out of that page's `sources`, and rewrite the page from its remaining sources, renumbering the markers. If the page has no sources left, delete it.
- **Rename or merge tags:** retag every affected note, then rewrite the surviving page from all its sources and delete the old page file.
- **Delete a note entirely:** only if the user asks for it. Remove it from every page it feeds as above, then delete the note file and its digest.

## 6. Finish
Run `npm run check` again. It must report no errors, and no untagged notes, missing pages, stale pages or missing digests among the ones you handled. Then stop and summarize for the user:
- each note's tags;
- which topic pages were created and which were updated;
- which digests were written;
- any disagreements you wrote into the text;
- anything you weren't sure about.

Don't commit. The user reviews and commits.
