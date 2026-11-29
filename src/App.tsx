import { useEffect, useMemo, useRef, useState } from "react";
import type { Library, Note, Topic } from "./lib/types.ts";
import { bodyToHtml, filterTopics, fmtDate, plural, slugFromHash } from "./lib/render.ts";
import { ditherMaskUrl } from "./lib/dither.ts";

/** Decorative 1-bit dithered scene, coloured by var(--ink) through a CSS mask. Hidden in print. */
function Dither({ seed, w, h, className }: { seed: string; w: number; h: number; className: string }) {
  const url = ditherMaskUrl(seed, w, h);
  return <div className={`dither no-print ${className}`} aria-hidden="true" style={{ maskImage: url, WebkitMaskImage: url }} />;
}

function useHashSlug(): string | null {
  const [slug, setSlug] = useState(() => slugFromHash(location.hash));
  useEffect(() => {
    const onHash = () => setSlug(slugFromHash(location.hash));
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);
  return slug;
}

export default function App({ library }: { library: Library }) {
  const { topics, notes } = library;
  const noteByName = useMemo(() => new Map(notes.map(n => [n.name, n])), [notes]);
  const slug = useHashSlug();
  const topic = topics.find(t => t.slug === slug) ?? null;
  const [filter, setFilter] = useState("");
  const mainRef = useRef<HTMLElement>(null);

  // Mobile shows either the list or the article; the prototype switches with body.reading.
  useEffect(() => {
    document.body.classList.toggle("reading", !!topic);
    document.title = topic ? `${topic.title} · Reading Library` : "Reading Library";
    mainRef.current?.scrollTo(0, 0);
  }, [topic]);

  const list = filterTopics(topics, filter);

  return (
    <div className="app">
      <aside>
        <div className="side-head">
          <h1>Reading Library</h1>
          <p>{topics.length ? `${plural(topics.length, "topic")} from ${plural(notes.length, "note")}` : "No topics yet"}</p>
        </div>
        <input
          className="search"
          type="search"
          placeholder="Find a topic"
          aria-label="Find a topic"
          value={filter}
          onChange={e => setFilter(e.target.value)}
        />
        <ul className="topics">
          {list.map(t => (
            <li key={t.slug} className={t.slug === topic?.slug ? "on" : ""}>
              <a href={`#/t/${encodeURIComponent(t.slug)}`} aria-current={t.slug === topic?.slug ? "page" : undefined}>
                <Dither seed={t.slug} w={20} h={20} className="d-thumb" />
                <div className="t-text">
                  <div className="t-title">{t.title}</div>
                  <div className="t-meta">
                    {plural(t.sources.length, "note")}
                    {t.updated ? `, updated ${fmtDate(t.updated)}` : ""}
                  </div>
                </div>
              </a>
            </li>
          ))}
          {!list.length && topics.length > 0 && (
            <li className="t-meta" style={{ padding: 10 }}>
              No topics match.
            </li>
          )}
        </ul>
      </aside>
      <main ref={mainRef}>{topic ? <TopicView topic={topic} noteByName={noteByName} /> : <Empty />}</main>
    </div>
  );
}

function Empty() {
  return (
    <div className="empty">
      <div className="drop">
        <Dither seed="reading-library" w={120} h={48} className="d-hero" />
        <h2>Pick a topic</h2>
        <p>Notes on the same subject are merged into one page you can read and print.</p>
      </div>
    </div>
  );
}

function TopicView({ topic, noteByName }: { topic: Topic; noteByName: Map<string, Note> }) {
  const html = useMemo(() => bodyToHtml(topic.markdown, topic.sources, true), [topic]);
  const sources = topic.sources.map(name => noteByName.get(name)).filter((n): n is Note => !!n);
  const [openRaw, setOpenRaw] = useState<Set<string>>(new Set());
  useEffect(() => setOpenRaw(new Set()), [topic.slug]);

  const toggle = (name: string) =>
    setOpenRaw(prev => {
      const next = new Set(prev);
      if (next.has(name)) next.delete(name);
      else next.add(name);
      return next;
    });

  return (
    <>
      <div className="toolbar">
        <a className="btn back" href="#/">
          Topics
        </a>
        <span className="spacer" />
        <button className="btn" onClick={() => window.print()}>
          Print
        </button>
      </div>
      <div className="sheet">
        <Dither seed={topic.slug} w={192} h={44} className="d-banner" />
        <article>
          <h1 className="title">
            <span>{topic.title}</span>
          </h1>
          {topic.summary && <p className="lede">{topic.summary}</p>}
          <div dangerouslySetInnerHTML={{ __html: html }} />
        </article>
      </div>
      <section className="sources no-print" aria-label="Source notes">
        <h2>Built from {plural(sources.length, "note")} (not printed)</h2>
        {sources.map(n => (
          <div className="src-row" key={n.name}>
            <span className="name">{n.name}</span>
            {n.addedAt && <span className="date">added {fmtDate(n.addedAt)}</span>}
            <button className="linkbtn" onClick={() => toggle(n.name)} aria-expanded={openRaw.has(n.name)}>
              {openRaw.has(n.name) ? "Hide" : "View"}
            </button>
            {openRaw.has(n.name) && <pre className="raw">{n.content}</pre>}
          </div>
        ))}
      </section>
    </>
  );
}
