// Node only: loads and validates content/ at build time. Never import from browser code.
import fs from "node:fs";
import path from "node:path";
import { parse as parseYaml } from "yaml";
import { gitAddedDates } from "./gitDates.ts";
import { sourceMarkers, unknownCallouts, unmarkedHeadings } from "./markdown.ts";
import type { Digest, Issue, Library, Note, Topic, Validation } from "./types.ts";

const NOTE_EXT = /\.(md|markdown|txt)$/i;
const TOPIC_EXT = /\.md$/i;
const DATE = /^\d{4}-\d{2}-\d{2}$/;
/** A tag is a topic slug: lowercase a-z0-9 words joined by single hyphens. */
export const TAG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export class FrontmatterError extends Error {}

/** Split a leading `---` YAML block from the body. Returns data = {} when there is none. */
export function parseFrontmatter(text: string): { data: Record<string, unknown>; body: string } {
  const src = text.replace(/^﻿/, "").replace(/\r\n?/g, "\n");
  const m = src.match(/^---\n([\s\S]*?)\n---[ \t]*(?:\n|$)/);
  if (!m) return { data: {}, body: src };
  let data: unknown;
  try {
    data = parseYaml(m[1]) ?? {};
  } catch (e) {
    throw new FrontmatterError(`frontmatter isn't valid YAML: ${(e as Error).message.split("\n")[0]}`);
  }
  if (typeof data !== "object" || Array.isArray(data)) throw new FrontmatterError("frontmatter must be a YAML mapping");
  return { data: data as Record<string, unknown>, body: src.slice(m[0].length) };
}

/** YAML turns `2026-11-23` into a Date; normalize to YYYY-MM-DD or keep the raw string. */
function toDateString(v: unknown): string | null {
  if (v == null || v === "") return null;
  if (v instanceof Date && !Number.isNaN(v.getTime())) return v.toISOString().slice(0, 10);
  return String(v).trim();
}

const listFiles = (dir: string, ext: RegExp): string[] =>
  fs.existsSync(dir)
    ? fs.readdirSync(dir, { withFileTypes: true }).filter(d => d.isFile() && ext.test(d.name)).map(d => d.name).sort()
    : [];

export interface LoadResult {
  library: Library;
  validation: Validation;
}

/** `takeaways` from frontmatter, or null when present but not a list of non-empty strings. */
function readTakeaways(v: unknown): string[] | null {
  if (v == null) return [];
  return Array.isArray(v) && v.every(t => typeof t === "string" && t.trim()) ? v.map(t => t.trim()) : null;
}

/** Suggested digest filename for a note: its name without the extension, plus .md. */
export const digestFileFor = (note: string): string => note.replace(NOTE_EXT, "") + ".md";

/**
 * Read `<dir>/notes`, `<dir>/topics` and `<dir>/digests`, then validate.
 * Topics with fatal frontmatter problems are left out of the library and reported as errors.
 */
export function loadLibrary(dir: string, opts: { gitDates?: boolean } = {}): LoadResult {
  const abs = path.resolve(dir);
  // realpath so keys match the paths git reports (e.g. macOS /var -> /private/var).
  const root = fs.existsSync(abs) ? fs.realpathSync(abs) : abs;
  const notesDir = path.join(root, "notes");
  const topicsDir = path.join(root, "topics");
  const digestsDir = path.join(root, "digests");
  const errors: Issue[] = [];
  const dates = opts.gitDates === false ? new Map<string, string>() : gitAddedDates(root);

  const notes: Note[] = [];
  for (const name of listFiles(notesDir, NOTE_EXT)) {
    const rel = `notes/${name}`;
    const raw = fs.readFileSync(path.join(notesDir, name), "utf8");
    let data: Record<string, unknown> = {};
    let content = raw;
    try {
      ({ data, body: content } = parseFrontmatter(raw));
    } catch (e) {
      errors.push({ file: rel, message: (e as Error).message });
    }
    let tags: string[] = [];
    if (data.tags != null) {
      const list = Array.isArray(data.tags) ? data.tags : [data.tags];
      if (!list.every(t => typeof t === "string")) errors.push({ file: rel, message: "`tags` must be a list of tag names" });
      else {
        tags = [...new Set(list.map(t => t.trim()))];
        const bad = tags.filter(t => !TAG.test(t));
        if (bad.length) errors.push({ file: rel, message: `tag${bad.length > 1 ? "s" : ""} ${bad.map(t => `"${t}"`).join(", ")} must be lowercase words joined by hyphens, e.g. ai-strategy` });
        tags = tags.filter(t => TAG.test(t));
      }
    }
    notes.push({ name, content, tags, addedAt: dates.get(path.join(notesDir, name)) ?? null, topicSlugs: [] });
  }

  const topics: Topic[] = [];
  for (const file of listFiles(topicsDir, TOPIC_EXT)) {
    const rel = `topics/${file}`;
    let parsed;
    try {
      parsed = parseFrontmatter(fs.readFileSync(path.join(topicsDir, file), "utf8"));
    } catch (e) {
      errors.push({ file: rel, message: (e as Error).message });
      continue;
    }
    const { data, body } = parsed;
    const title = typeof data.title === "string" ? data.title.trim() : "";
    const sources = data.sources;
    if (!title) errors.push({ file: rel, message: "missing `title` in frontmatter" });
    if (!Array.isArray(sources) || !sources.length || !sources.every(s => typeof s === "string" && s.trim())) {
      errors.push({ file: rel, message: "`sources` must be a non-empty list of note filenames" });
      continue;
    }
    const takeaways = readTakeaways(data.takeaways) ?? [];
    if (readTakeaways(data.takeaways) === null) errors.push({ file: rel, message: "`takeaways` must be a list of short sentences" });
    if (!title) continue;
    topics.push({
      slug: file.replace(TOPIC_EXT, ""),
      title,
      summary: typeof data.summary === "string" ? data.summary.trim() : "",
      updated: toDateString(data.updated),
      sources: (sources as string[]).map(s => s.trim()),
      takeaways,
      markdown: body.trim(),
    });
  }

  const digests: Digest[] = [];
  for (const file of listFiles(digestsDir, TOPIC_EXT)) {
    const rel = `digests/${file}`;
    let parsed;
    try {
      parsed = parseFrontmatter(fs.readFileSync(path.join(digestsDir, file), "utf8"));
    } catch (e) {
      errors.push({ file: rel, message: (e as Error).message });
      continue;
    }
    const { data, body } = parsed;
    const title = typeof data.title === "string" ? data.title.trim() : "";
    const note = typeof data.note === "string" ? data.note.trim() : "";
    if (!note) errors.push({ file: rel, message: "missing `note` in frontmatter: the filename of the note this rewrites" });
    if (!title) errors.push({ file: rel, message: "missing `title` in frontmatter" });
    const takeaways = readTakeaways(data.takeaways);
    if (takeaways === null) errors.push({ file: rel, message: "`takeaways` must be a list of short sentences" });
    if (!note || !title) continue;
    digests.push({
      file,
      note,
      title,
      summary: typeof data.summary === "string" ? data.summary.trim() : "",
      updated: toDateString(data.updated),
      takeaways: takeaways ?? [],
      markdown: body.trim(),
    });
  }

  topics.sort((a, b) => (b.updated ?? "").localeCompare(a.updated ?? "") || a.title.localeCompare(b.title));
  const library: Library = { topics, notes, digests };
  const v = validate(library);
  return { library, validation: { errors: [...errors, ...v.errors], warnings: v.warnings } };
}

/** Cross-file checks. Also fills in note.topicSlugs. A topic collects every note tagged with its slug. */
export function validate(library: Library): Validation {
  const errors: Issue[] = [];
  const warnings: Issue[] = [];
  const byName = new Map(library.notes.map(n => [n.name, n]));
  const topicSlugs = new Set(library.topics.map(t => t.slug));
  for (const n of library.notes) n.topicSlugs = [];

  for (const t of library.topics) {
    const rel = `topics/${t.slug}.md`;
    if (t.updated && !DATE.test(t.updated)) errors.push({ file: rel, message: `\`updated\` must be YYYY-MM-DD, got "${t.updated}"` });
    if (!TAG.test(t.slug)) errors.push({ file: rel, message: "the filename must be a tag: lowercase words joined by hyphens" });

    const seen = new Set<string>();
    for (const s of t.sources) {
      if (seen.has(s)) { errors.push({ file: rel, message: `source "${s}" is listed twice` }); continue; }
      seen.add(s);
      const note = byName.get(s);
      if (!note) { errors.push({ file: rel, message: `source "${s}" not found in notes/` }); continue; }
      if (!note.tags.includes(t.slug)) { errors.push({ file: rel, message: `source "${s}" isn't tagged "${t.slug}"; add the tag to the note or remove it from sources` }); continue; }
      note.topicSlugs.push(t.slug);
      if (note.addedAt && t.updated && DATE.test(t.updated) && note.addedAt > t.updated)
        warnings.push({ file: rel, message: `notes changed since this page was written: "${s}" was added ${note.addedAt}, page updated ${t.updated}` });
    }
    const missing = library.notes.filter(n => n.tags.includes(t.slug) && !seen.has(n.name));
    if (missing.length)
      warnings.push({ file: rel, message: `notes changed since this page was written: tagged "${t.slug}" but not in sources: ${missing.map(n => `"${n.name}"`).join(", ")}` });

    for (const m of sourceMarkers(t.markdown)) {
      const bad = m.refs.filter(n => n < 1 || n > t.sources.length);
      if (bad.length) errors.push({ file: rel, message: `body line ${m.line}: marker [[${bad.join(",")}]] is out of range (topic has ${t.sources.length} source${t.sources.length === 1 ? "" : "s"})` });
    }
    warnings.push(...styleWarnings(rel, t.markdown, t.takeaways));
    const unmarked = unmarkedHeadings(t.markdown);
    if (unmarked.length) warnings.push({ file: rel, message: `heading${unmarked.length > 1 ? "s" : ""} without a [[n]] source marker on body line ${unmarked.join(", ")}` });
  }

  for (const n of library.notes) if (!n.tags.length) warnings.push({ file: `notes/${n.name}`, message: "untagged note: add `tags:` to its frontmatter" });

  const pageless = new Map<string, string[]>();
  for (const n of library.notes) for (const tag of n.tags) if (!topicSlugs.has(tag)) pageless.set(tag, [...(pageless.get(tag) ?? []), n.name]);
  for (const [tag, names] of [...pageless].sort(([a], [b]) => a.localeCompare(b)))
    warnings.push({ file: `topics/${tag}.md`, message: `no topic page for tag "${tag}" yet (tagged: ${names.map(x => `"${x}"`).join(", ")})` });

  const digestOf = new Map<string, string>();
  for (const d of library.digests ?? []) {
    const rel = `digests/${d.file}`;
    if (d.updated && !DATE.test(d.updated)) errors.push({ file: rel, message: `\`updated\` must be YYYY-MM-DD, got "${d.updated}"` });
    const note = byName.get(d.note);
    if (!note) { errors.push({ file: rel, message: `note "${d.note}" not found in notes/` }); continue; }
    const other = digestOf.get(d.note);
    if (other) { errors.push({ file: rel, message: `note "${d.note}" already has a readable version: digests/${other}` }); continue; }
    digestOf.set(d.note, d.file);
    if (note.addedAt && d.updated && DATE.test(d.updated) && note.addedAt > d.updated)
      warnings.push({ file: rel, message: `note changed since this readable version was written: "${d.note}" was added ${note.addedAt}, digest updated ${d.updated}` });
    if (sourceMarkers(d.markdown).length) warnings.push({ file: rel, message: "readable versions don't use [[n]] markers; remove them" });
    warnings.push(...styleWarnings(rel, d.markdown, d.takeaways));
  }
  for (const n of library.notes)
    if (!digestOf.has(n.name)) warnings.push({ file: `digests/${digestFileFor(n.name)}`, message: `no readable version of "${n.name}" yet` });

  return { errors, warnings };
}

/** Checks shared by topic pages and readable versions: no # heading, takeaways present, known callouts. */
function styleWarnings(rel: string, markdown: string, takeaways: string[]): Issue[] {
  const out: Issue[] = [];
  if (/^#\s/m.test(markdown.replace(/^(```|~~~)[\s\S]*?^\1/gm, "")))
    out.push({ file: rel, message: "body has a # heading; use ## and ### (the title comes from frontmatter)" });
  if (!takeaways.length) out.push({ file: rel, message: "no `takeaways` in frontmatter; add 3 to 5 key points" });
  for (const c of unknownCallouts(markdown))
    out.push({ file: rel, message: `body line ${c.line}: unknown callout [!${c.kind}]; use SUMMARY, DEFINITION, NUMBERS, WARNING or EXAMPLE` });
  return out;
}
