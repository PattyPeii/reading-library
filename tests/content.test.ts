import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { loadLibrary, parseFrontmatter, validate } from "../src/lib/content.ts";
import type { Digest, Library } from "../src/lib/types.ts";

const fx = (name: string) => path.join(__dirname, "fixtures", name);
const load = (name: string) => loadLibrary(fx(name), { gitDates: false });
const digest = (note: string, over: Partial<Digest> = {}): Digest => ({
  file: note.replace(/\.\w+$/, ".md"), note, title: "D", summary: "", updated: "2026-11-01", takeaways: ["k"], markdown: "## A", ...over,
});
const messages = (issues: { file: string; message: string }[]) => issues.map(i => `${i.file}: ${i.message}`);

describe("parseFrontmatter", () => {
  it("splits YAML from the body and normalizes CRLF and BOM", () => {
    const { data, body } = parseFrontmatter("﻿---\r\ntitle: Hi\r\nsources: [a.md]\r\n---\r\n## Body [[1]]\r\n");
    expect(data).toEqual({ title: "Hi", sources: ["a.md"] });
    expect(body).toBe("## Body [[1]]\n");
  });
  it("returns empty data when there is no frontmatter", () => {
    expect(parseFrontmatter("## Just body")).toEqual({ data: {}, body: "## Just body" });
  });
  it("throws on invalid YAML and on non-mapping YAML", () => {
    expect(() => parseFrontmatter("---\ntitle: [x\n---\n")).toThrow(/isn't valid YAML/);
    expect(() => parseFrontmatter("---\n- a\n---\n")).toThrow(/must be a YAML mapping/);
  });
});

describe("loadLibrary on the valid fixture", () => {
  const { library, validation } = load("valid");

  it("has no errors", () => {
    expect(validation.errors).toEqual([]);
  });

  it("orders topics by updated desc and parses fields", () => {
    expect(library.topics.map(t => t.slug)).toEqual(["sleep", "http-caching"]);
    const http = library.topics[1];
    expect(http).toMatchObject({
      title: "How HTTP caching works",
      summary: "Freshness, revalidation and where caches live.",
      updated: "2026-11-20",
      sources: ["caching-notes.md", "cdn_reading.md"],
    });
    expect(http.markdown.startsWith("## Freshness [[1]]")).toBe(true);
    expect(library.topics[0].summary).toBe("");
  });

  it("loads .md and .txt notes, sorted, with tags, and links them to their topics", () => {
    expect(library.notes.map(n => [n.name, n.tags, n.topicSlugs])).toEqual([
      ["caching-notes.md", ["http-caching"], ["http-caching"]],
      ["cdn_reading.md", ["http-caching"], ["http-caching"]],
      ["sleep-chapter-1.txt", ["sleep"], ["sleep"]],
      ["unsorted-idea.md", [], []],
    ]);
    expect(library.notes[2].content).toBe("Adults need 7 to 9 hours of sleep.\n");
  });

  it("every source resolves to a note", () => {
    const names = new Set(library.notes.map(n => n.name));
    for (const t of library.topics) for (const s of t.sources) expect(names.has(s)).toBe(true);
  });

  it("strips note frontmatter from the content", () => {
    expect(library.notes[0].content.startsWith("# Caching notes")).toBe(true);
  });

  it("warns about the untagged note only (fenced # line is not a heading)", () => {
    expect(messages(validation.warnings)).toEqual(["notes/unsorted-idea.md: untagged note: add `tags:` to its frontmatter"]);
  });

  it("loads one readable version per note", () => {
    expect(library.digests.map(d => [d.file, d.note])).toEqual([
      ["caching-notes.md", "caching-notes.md"],
      ["cdn_reading.md", "cdn_reading.md"],
      ["sleep-chapter-1.md", "sleep-chapter-1.txt"],
      ["unsorted-idea.md", "unsorted-idea.md"],
    ]);
    expect(library.digests[0]).toMatchObject({ title: "caching-notes", summary: "Readable version.", updated: "2026-11-20", takeaways: ["Key point."] });
    expect(library.digests[0].markdown.startsWith("## Main idea")).toBe(true);
  });

  it("dates are null without git", () => {
    expect(library.notes.every(n => n.addedAt === null)).toBe(true);
  });
});

describe("invalid fixtures fail with a clear message", () => {
  it.each([
    ["missing-source", ['topics/t.md: source "ghost.md" not found in notes/']],
    ["wrong-tag", ['topics/second.md: source "shared.md" isn\'t tagged "second"; add the tag to the note or remove it from sources']],
    ["bad-tag", ['notes/one.md: tag "Bad Tag" must be lowercase words joined by hyphens, e.g. ai-strategy']],
    ["bad-marker", [
      "topics/t.md: body line 3: marker [[3]] is out of range (topic has 1 source)",
      "topics/t.md: body line 5: marker [[0]] is out of range (topic has 1 source)",
    ]],
    ["no-title", ["topics/t.md: missing `title` in frontmatter"]],
  ])("%s", (name, expected) => {
    expect(messages(load(name).validation.errors)).toEqual(expected);
  });

  it("bad-yaml", () => {
    const errs = messages(load("bad-yaml").validation.errors);
    expect(errs).toHaveLength(1);
    expect(errs[0]).toMatch(/^topics\/t\.md: frontmatter isn't valid YAML/);
  });
});

describe("validate edge cases", () => {
  const lib = (over: Partial<Library["topics"][0]>, addedAt: string | null = null): Library => ({
    notes: [{ name: "a.md", content: "a", tags: ["t"], addedAt, topicSlugs: [] }],
    topics: [{ slug: "t", title: "T", summary: "", updated: "2026-11-01", sources: ["a.md"], takeaways: ["k"], markdown: "## A [[1]]", ...over }],
    digests: [digest("a.md")],
  });

  it("warns when a note was added after the page was updated", () => {
    expect(messages(validate(lib({}, "2026-11-05")).warnings)).toEqual([
      'topics/t.md: notes changed since this page was written: "a.md" was added 2026-11-05, page updated 2026-11-01',
      'digests/a.md: note changed since this readable version was written: "a.md" was added 2026-11-05, digest updated 2026-11-01',
    ]);
    expect(validate(lib({}, "2026-11-01")).warnings).toEqual([]);
  });

  it("lets one note feed several topics and warns about tags without a page", () => {
    const l: Library = {
      notes: [
        { name: "a.md", content: "a", tags: ["t", "u", "v"], addedAt: null, topicSlugs: [] },
        { name: "b.md", content: "b", tags: ["t"], addedAt: null, topicSlugs: [] },
      ],
      topics: [
        { slug: "t", title: "T", summary: "", updated: null, sources: ["a.md"], takeaways: ["k"], markdown: "## A [[1]]" },
        { slug: "u", title: "U", summary: "", updated: null, sources: ["a.md"], takeaways: ["k"], markdown: "## A [[1]]" },
      ],
      digests: [digest("a.md"), digest("b.md")],
    };
    const v = validate(l);
    expect(v.errors).toEqual([]);
    expect(l.notes[0].topicSlugs).toEqual(["t", "u"]);
    expect(messages(v.warnings)).toEqual([
      'topics/t.md: notes changed since this page was written: tagged "t" but not in sources: "b.md"',
      'topics/v.md: no topic page for tag "v" yet (tagged: "a.md")',
    ]);
  });

  it("errors when a note has broken frontmatter or non-string tags", () => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), "rl-"));
    fs.mkdirSync(path.join(dir, "notes"));
    fs.writeFileSync(path.join(dir, "notes", "a.md"), "---\ntags: [x\n---\nbody");
    fs.writeFileSync(path.join(dir, "notes", "b.md"), "---\ntags: [1, {a: b}]\n---\nbody");
    const errs = messages(loadLibrary(dir, { gitDates: false }).validation.errors);
    expect(errs[0]).toMatch(/^notes\/a\.md: frontmatter isn't valid YAML/);
    expect(errs[1]).toBe("notes/b.md: `tags` must be a list of tag names");
  });

  it("errors on a bad updated date and a source listed twice", () => {
    expect(messages(validate(lib({ updated: "Nov 1", sources: ["a.md", "a.md"] })).errors)).toEqual([
      'topics/t.md: `updated` must be YYYY-MM-DD, got "Nov 1"',
      'topics/t.md: source "a.md" is listed twice',
    ]);
  });

  it("warns on a # heading and on headings without markers", () => {
    expect(messages(validate(lib({ markdown: "# Big\n## A [[1]]\n## B" })).warnings)).toEqual([
      "topics/t.md: body has a # heading; use ## and ### (the title comes from frontmatter)",
      "topics/t.md: heading without a [[n]] source marker on body line 3",
    ]);
  });

  it("warns when takeaways are missing and on unknown callouts", () => {
    expect(messages(validate(lib({ takeaways: [], markdown: "## A [[1]]\n> [!TIP] x\n> [!WARNING] y" })).warnings)).toEqual([
      "topics/t.md: no `takeaways` in frontmatter; add 3 to 5 key points",
      "topics/t.md: body line 2: unknown callout [!TIP]; use SUMMARY, DEFINITION, NUMBERS, WARNING or EXAMPLE",
    ]);
  });

  it("parses takeaways and errors when they aren't a list of strings", () => {
    expect(load("valid").library.topics[0].takeaways).toEqual(["Adults need **7 to 9** hours."]);
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), "rl-"));
    fs.mkdirSync(path.join(dir, "notes"));
    fs.mkdirSync(path.join(dir, "topics"));
    fs.writeFileSync(path.join(dir, "notes", "a.md"), "---\ntags: [x]\n---\nbody");
    fs.writeFileSync(path.join(dir, "topics", "x.md"), "---\ntitle: X\ntakeaways: one line\nsources: [a.md]\n---\n## A [[1]]");
    expect(messages(loadLibrary(dir, { gitDates: false }).validation.errors)).toEqual(["topics/x.md: `takeaways` must be a list of short sentences"]);
  });

  it("errors when sources is missing or empty", () => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), "rl-"));
    fs.mkdirSync(path.join(dir, "topics"));
    fs.writeFileSync(path.join(dir, "topics", "x.md"), "---\ntitle: X\nsources: []\n---\n");
    expect(messages(loadLibrary(dir, { gitDates: false }).validation.errors)).toEqual([
      "topics/x.md: `sources` must be a non-empty list of note filenames",
    ]);
  });
});

describe("git added dates", () => {
  it("uses the date of the commit that added each note; uncommitted notes stay null", () => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), "rl-git-"));
    const git = (...args: string[]) => execFileSync("git", args, { cwd: dir, stdio: "ignore" });
    fs.mkdirSync(path.join(dir, "content", "notes"), { recursive: true });
    fs.writeFileSync(path.join(dir, "content", "notes", "old.md"), "v1");
    git("init", "-q");
    git("-c", "user.email=t@example.com", "-c", "user.name=t", "add", ".");
    execFileSync("git", ["-c", "user.email=t@example.com", "-c", "user.name=t", "commit", "-qm", "add"], {
      cwd: dir, stdio: "ignore", env: { ...process.env, GIT_COMMITTER_DATE: "2026-01-02T10:00:00Z", GIT_AUTHOR_DATE: "2026-01-02T10:00:00Z" },
    });
    // A later edit must not change the "added" date.
    fs.writeFileSync(path.join(dir, "content", "notes", "old.md"), "v2");
    execFileSync("git", ["-c", "user.email=t@example.com", "-c", "user.name=t", "commit", "-qam", "edit"], {
      cwd: dir, stdio: "ignore", env: { ...process.env, GIT_COMMITTER_DATE: "2026-03-04T10:00:00Z", GIT_AUTHOR_DATE: "2026-03-04T10:00:00Z" },
    });
    fs.writeFileSync(path.join(dir, "content", "notes", "new.md"), "not committed");

    const { library } = loadLibrary(path.join(dir, "content"));
    expect(Object.fromEntries(library.notes.map(n => [n.name, n.addedAt]))).toEqual({ "new.md": null, "old.md": "2026-01-02" });
  });
});

describe("readable versions (digests)", () => {
  const base = (digests: Digest[], addedAt: string | null = null): Library => ({
    notes: [
      { name: "a.md", content: "a", tags: ["t"], addedAt, topicSlugs: [] },
      { name: "b.txt", content: "b", tags: ["t"], addedAt: null, topicSlugs: [] },
    ],
    topics: [{ slug: "t", title: "T", summary: "", updated: "2026-11-01", sources: ["a.md", "b.txt"], takeaways: ["k"], markdown: "## A [[1,2]]" }],
    digests,
  });

  it("warns about notes without a readable version, suggesting a filename", () => {
    expect(messages(validate(base([digest("a.md")])).warnings)).toEqual(['digests/b.md: no readable version of "b.txt" yet']);
  });

  it("errors on an unknown note, a second digest for one note and a bad date", () => {
    const v = validate(base([digest("a.md"), digest("b.txt"), digest("ghost.md"), digest("a.md", { file: "a2.md" }), digest("b.txt", { file: "b2.md", updated: "soon" })]));
    expect(messages(v.errors)).toEqual([
      'digests/ghost.md: note "ghost.md" not found in notes/',
      'digests/a2.md: note "a.md" already has a readable version: digests/a.md',
      'digests/b2.md: `updated` must be YYYY-MM-DD, got "soon"',
      'digests/b2.md: note "b.txt" already has a readable version: digests/b.md',
    ]);
  });

  it("warns when the note is newer, on markers, # headings, missing takeaways and unknown callouts", () => {
    expect(messages(validate(base([digest("a.md"), digest("b.txt")], "2026-11-05")).warnings)).toEqual([
      'topics/t.md: notes changed since this page was written: "a.md" was added 2026-11-05, page updated 2026-11-01',
      'digests/a.md: note changed since this readable version was written: "a.md" was added 2026-11-05, digest updated 2026-11-01',
    ]);
    const v = validate(base([digest("a.md", { takeaways: [], markdown: "# Big\n## A [[1]]\n> [!TIP] x" }), digest("b.txt")]));
    expect(messages(v.warnings)).toEqual([
      "digests/a.md: readable versions don't use [[n]] markers; remove them",
      "digests/a.md: body has a # heading; use ## and ### (the title comes from frontmatter)",
      "digests/a.md: no `takeaways` in frontmatter; add 3 to 5 key points",
      "digests/a.md: body line 3: unknown callout [!TIP]; use SUMMARY, DEFINITION, NUMBERS, WARNING or EXAMPLE",
    ]);
  });

  it("errors on missing note or title and on bad takeaways when loading", () => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), "rl-"));
    fs.mkdirSync(path.join(dir, "digests"));
    fs.writeFileSync(path.join(dir, "digests", "x.md"), "---\ntitle: X\n---\nbody");
    fs.writeFileSync(path.join(dir, "digests", "y.md"), "---\nnote: y.md\ntakeaways: one\n---\nbody");
    expect(messages(loadLibrary(dir, { gitDates: false }).validation.errors)).toEqual([
      "digests/x.md: missing `note` in frontmatter: the filename of the note this rewrites",
      "digests/y.md: missing `title` in frontmatter",
      "digests/y.md: `takeaways` must be a list of short sentences",
    ]);
  });
});
