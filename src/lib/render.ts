// Browser-side rendering helpers. Pure functions here are tested in Node; the
// marked + DOMPurify step needs a DOM, so it lives in bodyToHtml only.
import DOMPurify from "dompurify";
import { Marked, marked } from "marked";
import { CALLOUT_LINE, CALLOUTS, MARKER_LINE } from "./markdown.ts";
import type { Topic } from "./types.ts";

const esc = (s: string): string =>
  s.replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

/**
 * Same behavior as the prototype's bodyToHtml, before Markdown parsing:
 * heading markers become a "From a.md, c.md" line (or are dropped when withSources is false).
 */
export function markersToMarkdown(body: string, names: string[], withSources: boolean): string {
  return (body || "")
    .split("\n")
    .map(line => {
      const m = line.match(MARKER_LINE);
      if (!m) return line.replace(/\s*\[\[[\d,\s]*$/, "");
      if (!withSources) return m[1];
      const used = [...new Set(m[2].split(",").map(x => parseInt(x, 10)).filter(x => x > 0))]
        .map(i => names[i - 1])
        .filter(Boolean);
      return m[1] + (used.length ? `\n\n<p class="src">From ${used.map(esc).join(", ")}</p>\n` : "");
    })
    .join("\n");
}

/**
 * `> [!KIND] text` blockquotes become callout blocks (raw HTML around Markdown, so the inside still renders).
 * Unknown kinds are left as ordinary blockquotes. Code fences are left alone.
 */
export function calloutsToMarkdown(md: string): string {
  const lines = (md || "").split("\n");
  const out: string[] = [];
  let fence = false;
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (/^\s*(```|~~~)/.test(line)) fence = !fence;
    const m = !fence && line.match(CALLOUT_LINE);
    const kind = m ? m[1].toUpperCase() : "";
    if (!m || !(kind in CALLOUTS)) {
      out.push(line);
      continue;
    }
    const inner = m[2] ? [m[2]] : [];
    while (i + 1 < lines.length && /^>/.test(lines[i + 1])) inner.push(lines[++i].replace(/^>\s?/, ""));
    const label = CALLOUTS[kind];
    const cls = kind === "SUMMARY" ? "sec-summary" : `callout c-${kind.toLowerCase()}`;
    out.push(`<div class="${cls}">${label ? `<p class="callout-label">${label}</p>` : ""}`, "", ...inner, "", "</div>", "");
  }
  return out.join("\n");
}

export interface FlowRow {
  label: string;
  steps: { title: string; caption: string }[];
}

/**
 * A ```flow block: one step per line as `Title | caption` (caption optional).
 * A line ending with ":" starts a new labeled row. Blank lines are ignored.
 */
export function parseFlow(text: string): FlowRow[] {
  const rows: FlowRow[] = [];
  for (const raw of (text || "").split("\n")) {
    const line = raw.trim();
    if (!line) continue;
    if (line.endsWith(":") && !line.includes("|")) {
      rows.push({ label: line.slice(0, -1).trim(), steps: [] });
      continue;
    }
    if (!rows.length) rows.push({ label: "", steps: [] });
    const [title, ...rest] = line.split("|");
    rows[rows.length - 1].steps.push({ title: title.trim(), caption: rest.join("|").trim() });
  }
  return rows.filter(r => r.steps.length);
}

export function flowToHtml(text: string): string {
  const rows = parseFlow(text)
    .map(
      r =>
        `<div class="flow-row">${r.label ? `<p class="flow-label">${esc(r.label)}</p>` : ""}<ol class="flow-steps">${r.steps
          .map(s => `<li><span class="flow-title">${esc(s.title)}</span>${s.caption ? `<span class="flow-cap">${esc(s.caption)}</span>` : ""}</li>`)
          .join("")}</ol></div>`,
    )
    .join("");
  return `<div class="flow">${rows}</div>\n`;
}

const md = new Marked({
  renderer: {
    code(token) {
      return token.lang?.trim() === "flow" ? flowToHtml(token.text) : false;
    },
  },
});

export function bodyToHtml(body: string, names: string[], withSources: boolean): string {
  const html = md.parse(calloutsToMarkdown(markersToMarkdown(body, names, withSources)), { async: false });
  return DOMPurify.sanitize(html);
}

/** Inline Markdown (bold, code, links) for short strings such as takeaways. */
export function inlineToHtml(text: string): string {
  return DOMPurify.sanitize(md.parseInline(text || "", { async: false }));
}

/** "26 Nov 2026" style, from YYYY-MM-DD read as a local date (so the day never shifts). */
export function fmtDate(iso: string | null): string {
  const m = iso?.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!m) return "";
  return new Date(+m[1], +m[2] - 1, +m[3]).toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" });
}

/** "Find a topic": case-insensitive match on title or summary. */
export function filterTopics(topics: Topic[], query: string): Topic[] {
  const f = query.trim().toLowerCase();
  if (!f) return topics;
  return topics.filter(t => t.title.toLowerCase().includes(f) || t.summary.toLowerCase().includes(f));
}

export const plural = (n: number, word: string): string => `${n} ${word}${n !== 1 ? "s" : ""}`;

/** Reads `#/t/<slug>`; anything else means no topic. */
export function slugFromHash(hash: string): string | null {
  const m = hash.match(/^#\/t\/([^/?#]+)/);
  if (!m) return null;
  try {
    return decodeURIComponent(m[1]);
  } catch {
    return m[1];
  }
}

export type Route = { kind: "topic"; slug: string } | { kind: "note"; name: string } | null;

const decode = (s: string): string => {
  try {
    return decodeURIComponent(s);
  } catch {
    return s;
  }
};

/** Reads `#/t/<slug>` (a topic) or `#/n/<file>` (a raw note); anything else is the home view. */
export function routeFromHash(hash: string): Route {
  const m = hash.match(/^#\/([tn])\/([^/?#]+)/);
  if (!m) return null;
  return m[1] === "t" ? { kind: "topic", slug: decode(m[2]) } : { kind: "note", name: decode(m[2]) };
}

export interface TocItem {
  level: 2 | 3;
  text: string;
  id: string;
  /** "1", "1.2" style section number. */
  num: string;
  /** Reading minutes for a ## section, subsections included (at least 1). Not set on ###. */
  minutes?: number;
}

/** Plain heading text: markers and simple inline Markdown removed. */
const headingText = (raw: string): string =>
  raw
    .replace(/\s*\[\[[\d,\s]*\]\]\s*$/, "")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/[*_`]/g, "")
    .replace(/\s*#+\s*$/, "")
    .trim();

/** The ## and ### headings of a topic body, in order, with ids and section numbers. Skips code fences. */
export function tocFromBody(body: string): TocItem[] {
  const out: TocItem[] = [];
  let fence = false;
  let h2 = 0;
  let h3 = 0;
  let words: string[] = [];
  let current: TocItem | null = null;
  const close = () => {
    if (current) current.minutes = readMinutes(words.join(" "));
    words = [];
  };
  for (const line of (body || "").split("\n")) {
    if (/^\s*(```|~~~)/.test(line)) fence = !fence;
    const m = !fence && line.match(/^(#{2,3})\s+(.+)$/);
    if (!m) {
      words.push(line);
      continue;
    }
    if (m[1].length === 2) close();
    const level = m[1].length as 2 | 3;
    if (level === 2) {
      h2++;
      h3 = 0;
    } else h3++;
    const num = level === 2 ? `${h2}` : `${h2 || 0}.${h3}`;
    const item: TocItem = { level, text: headingText(m[2]), id: `sec-${num.replace(".", "-")}`, num };
    if (level === 2) current = item;
    out.push(item);
  }
  close();
  return out;
}

/** Gives the rendered h2/h3 tags the ids from tocFromBody, in document order. */
export function addHeadingIds(html: string, toc: TocItem[]): string {
  let i = 0;
  return html.replace(/<h([23])>/g, (tag, lvl) => {
    const item = toc[i];
    if (!item || String(item.level) !== lvl) return tag;
    i++;
    return `<h${lvl} id="${item.id}">`;
  });
}

/** Rough reading time at 220 words a minute, at least 1. */
export function readMinutes(text: string): number {
  const words = (text || "").replace(/\[\[[\d,\s]*\]\]/g, "").split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}

/** Raw note as HTML (Markdown notes) — .txt notes are left to the caller to show as plain text. */
export function noteToHtml(content: string): string {
  return DOMPurify.sanitize(marked.parse(content || "", { async: false }));
}

export const isPlainText = (name: string): boolean => /\.txt$/i.test(name);

/** "Find a note": case-insensitive match on filename, or on extra text such as the readable version's title. */
export function filterNotes<T extends { name: string }>(notes: T[], query: string, extra: (n: T) => string = () => ""): T[] {
  const f = query.trim().toLowerCase();
  return f ? notes.filter(n => n.name.toLowerCase().includes(f) || extra(n).toLowerCase().includes(f)) : notes;
}
