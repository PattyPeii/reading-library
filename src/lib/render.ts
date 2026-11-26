// Browser-side rendering helpers. Pure functions here are tested in Node; the
// marked + DOMPurify step needs a DOM, so it lives in bodyToHtml only.
import DOMPurify from "dompurify";
import { marked } from "marked";
import { MARKER_LINE } from "./markdown.ts";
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

export function bodyToHtml(body: string, names: string[], withSources: boolean): string {
  const html = marked.parse(markersToMarkdown(body, names, withSources), { async: false });
  return DOMPurify.sanitize(html);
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
