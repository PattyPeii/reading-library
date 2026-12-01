import { describe, expect, it } from "vitest";
import { filterTopics, fmtDate, markersToMarkdown, plural, slugFromHash } from "../src/lib/render.ts";
import type { Topic } from "../src/lib/types.ts";

describe("markersToMarkdown", () => {
  const names = ["a.md", "b.md", "c.md"];

  it("turns a heading marker into a From line", () => {
    const out = markersToMarkdown("## Caching [[1,3]]\nText", names, true);
    expect(out).toBe('## Caching\n\n<p class="src">From a.md, c.md</p>\n\nText');
  });

  it("drops duplicate and out-of-range refs", () => {
    expect(markersToMarkdown("## X [[2,2,9]]", names, true)).toBe('## X\n\n<p class="src">From b.md</p>\n');
    expect(markersToMarkdown("## X [[9]]", names, true)).toBe("## X");
  });

  it("strips markers without a source line when sources are off", () => {
    expect(markersToMarkdown("## X [[1]]\n### Y [[2,3]]", names, false)).toBe("## X\n### Y");
  });

  it("escapes note names", () => {
    expect(markersToMarkdown("## X [[1]]", ["<b>.md"], true)).toContain("From &lt;b&gt;.md");
  });

  it("leaves other lines alone", () => {
    expect(markersToMarkdown("Plain [[ text\n- item", names, true)).toBe("Plain [[ text\n- item");
  });
});

describe("fmtDate", () => {
  it("formats YYYY-MM-DD as a local date without shifting the day", () => {
    expect(fmtDate("2026-11-26")).toContain("26");
    expect(fmtDate("2026-11-26")).toContain("2026");
  });
  it("returns empty for missing or malformed dates", () => {
    expect(fmtDate(null)).toBe("");
    expect(fmtDate("26/11/2026")).toBe("");
  });
});

describe("filterTopics", () => {
  const t = (title: string, summary = ""): Topic => ({ slug: title, title, summary, updated: null, sources: [], takeaways: [], markdown: "" });
  const topics = [t("HTTP caching", "Cache headers"), t("Agents", "How coding agents work")];

  it("matches title or summary, case-insensitively", () => {
    expect(filterTopics(topics, "http").map(x => x.title)).toEqual(["HTTP caching"]);
    expect(filterTopics(topics, "CODING").map(x => x.title)).toEqual(["Agents"]);
  });
  it("returns everything for an empty query and nothing for no hits", () => {
    expect(filterTopics(topics, "  ")).toHaveLength(2);
    expect(filterTopics(topics, "zzz")).toHaveLength(0);
  });
});

describe("slugFromHash", () => {
  it("reads #/t/<slug>", () => {
    expect(slugFromHash("#/t/http-caching")).toBe("http-caching");
    expect(slugFromHash("#/t/a%20b")).toBe("a b");
  });
  it("returns null for other hashes", () => {
    expect(slugFromHash("")).toBeNull();
    expect(slugFromHash("#/")).toBeNull();
    expect(slugFromHash("#/x/y")).toBeNull();
  });
});

describe("plural", () => {
  it("adds s except for one", () => {
    expect(plural(1, "note")).toBe("1 note");
    expect(plural(0, "note")).toBe("0 notes");
    expect(plural(4, "topic")).toBe("4 topics");
  });
});

import { addHeadingIds, filterNotes, readMinutes, routeFromHash, tocFromBody } from "../src/lib/render.ts";

describe("routeFromHash", () => {
  it("reads topic and note routes", () => {
    expect(routeFromHash("#/t/http-caching")).toEqual({ kind: "topic", slug: "http-caching" });
    expect(routeFromHash("#/n/The%20AI%20Organization_.md")).toEqual({ kind: "note", name: "The AI Organization_.md" });
    expect(routeFromHash("#/")).toBeNull();
    expect(routeFromHash("")).toBeNull();
  });
});

describe("tocFromBody", () => {
  const body = "## One [[1]]\ntext\n### Sub `a` [[1]]\n```\n## not a heading\n```\n## Two **b** [[2]]\n### Sub2\n#### deep";
  it("lists ## and ### with numbers, skipping fences and markers", () => {
    expect(tocFromBody(body)).toEqual([
      { level: 2, text: "One", id: "sec-1", num: "1", minutes: 1 },
      { level: 3, text: "Sub a", id: "sec-1-1", num: "1.1" },
      { level: 2, text: "Two b", id: "sec-2", num: "2", minutes: 1 },
      { level: 3, text: "Sub2", id: "sec-2-1", num: "2.1" },
    ]);
  });
  it("adds ids to rendered headings in order", () => {
    const toc = tocFromBody("## A\n### B\n## C");
    expect(addHeadingIds("<h2>A</h2><h3>B</h3><h2>C</h2>", toc)).toBe('<h2 id="sec-1">A</h2><h3 id="sec-1-1">B</h3><h2 id="sec-2">C</h2>');
  });
});

describe("readMinutes and filterNotes", () => {
  it("estimates reading time", () => {
    expect(readMinutes("")).toBe(1);
    expect(readMinutes(Array(660).fill("w").join(" "))).toBe(3);
  });
  it("filters notes by name", () => {
    expect(filterNotes([{ name: "Alpha.md" }, { name: "beta.txt" }], "ALP")).toEqual([{ name: "Alpha.md" }]);
  });
});

import { calloutsToMarkdown, flowToHtml, parseFlow } from "../src/lib/render.ts";
import { unknownCallouts } from "../src/lib/markdown.ts";

describe("section minutes", () => {
  it("counts words of a ## section and its subsections", () => {
    const words = (n: number) => Array(n).fill("w").join(" ");
    const toc = tocFromBody(`## A\n${words(440)}\n### A1\n${words(220)}\n## B\n${words(10)}`);
    expect(toc.map(t => t.minutes)).toEqual([3, undefined, 1]);
  });
});

describe("calloutsToMarkdown", () => {
  it("wraps known callouts in a labeled block and keeps the inside as Markdown", () => {
    expect(calloutsToMarkdown("> [!DEFINITION] **Agent**: a loop\n> second line\nafter")).toBe(
      '<div class="callout c-definition"><p class="callout-label">Definition</p>\n\n**Agent**: a loop\nsecond line\n\n</div>\n\nafter',
    );
  });
  it("renders SUMMARY without a label, accepts text on the next line, and is case-insensitive", () => {
    expect(calloutsToMarkdown("> [!summary]\n> In short.")).toBe('<div class="sec-summary">\n\nIn short.\n\n</div>\n');
  });
  it("leaves unknown kinds and fenced code alone", () => {
    expect(calloutsToMarkdown("> [!FOO] x")).toBe("> [!FOO] x");
    expect(calloutsToMarkdown("```\n> [!NOTE] x\n```")).toBe("```\n> [!NOTE] x\n```");
    expect(unknownCallouts("> [!FOO] x\n> [!WARNING] y\n```\n> [!BAR]\n```")).toEqual([{ line: 1, kind: "FOO" }]);
  });
});

describe("flow blocks", () => {
  it("parses labeled rows and captions", () => {
    expect(parseFlow("Old:\nA | 2d\nB\n\nNew:\nC | mins | fast")).toEqual([
      { label: "Old", steps: [{ title: "A", caption: "2d" }, { title: "B", caption: "" }] },
      { label: "New", steps: [{ title: "C", caption: "mins | fast" }] },
    ]);
    expect(parseFlow("A\nB")).toEqual([{ label: "", steps: [{ title: "A", caption: "" }, { title: "B", caption: "" }] }]);
  });
  it("escapes step text", () => {
    expect(flowToHtml("<b> | x&y")).toContain('<span class="flow-title">&lt;b&gt;</span><span class="flow-cap">x&amp;y</span>');
  });
});
