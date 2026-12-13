import { useEffect, useMemo, useRef, useState } from "react";
import type { Digest, Library, Note, Topic } from "./lib/types.ts";
import {
  addHeadingIds,
  bodyToHtml,
  filterNotes,
  filterTopics,
  fmtDate,
  inlineToHtml,
  isPlainText,
  noteToHtml,
  plural,
  readMinutes,
  routeFromHash,
  tocFromBody,
  type Route,
  type TocItem,
} from "./lib/render.ts";
import { ditherMaskUrl } from "./lib/dither.ts";

/** Decorative 1-bit dithered scene, filled with the hologram foil through a CSS mask. Hidden in print. */
function Dither({ seed, w, h, className }: { seed: string; w: number; h: number; className: string }) {
  const url = ditherMaskUrl(seed, w, h);
  return <div className={`dither no-print ${className}`} aria-hidden="true" style={{ maskImage: url, WebkitMaskImage: url }} />;
}

function useRoute(): Route {
  const [route, setRoute] = useState(() => routeFromHash(location.hash));
  useEffect(() => {
    const onHash = () => setRoute(routeFromHash(location.hash));
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);
  return route;
}

type Tab = "topics" | "notes";

const topicHref = (slug: string) => `#/t/${encodeURIComponent(slug)}`;
const noteHref = (name: string) => `#/n/${encodeURIComponent(name)}`;

export default function App({ library }: { library: Library }) {
  const { topics, notes, digests } = library;
  const noteByName = useMemo(() => new Map(notes.map(n => [n.name, n])), [notes]);
  const digestByNote = useMemo(() => new Map((digests ?? []).map(d => [d.note, d])), [digests]);
  const topicBySlug = useMemo(() => new Map(topics.map(t => [t.slug, t])), [topics]);
  const route = useRoute();
  const topic = route?.kind === "topic" ? (topicBySlug.get(route.slug) ?? null) : null;
  const note = route?.kind === "note" ? (noteByName.get(route.name) ?? null) : null;
  const [tab, setTab] = useState<Tab>(route?.kind === "note" ? "notes" : "topics");
  const [filter, setFilter] = useState("");
  const mainRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (route?.kind === "note") setTab("notes");
    else if (route?.kind === "topic") setTab("topics");
  }, [route?.kind]);

  // Mobile shows either the list or the page; the prototype switches with body.reading.
  useEffect(() => {
    document.body.classList.toggle("reading", !!(topic || note));
    const noteTitle = note ? (digestByNote.get(note.name)?.title ?? note.name) : "";
    document.title = topic ? `${topic.title} · Reading Library` : note ? `${noteTitle} · Reading Library` : "Reading Library";
    mainRef.current?.scrollTo(0, 0);
  }, [topic, note, digestByNote]);

  const topicList = filterTopics(topics, filter);
  const noteList = filterNotes(notes, filter, n => digestByNote.get(n.name)?.title ?? "");
  const untagged = notes.filter(n => !n.tags.length).length;

  return (
    <div className="app">
      <aside>
        <div className="side-head">
          <h1>Reading Library</h1>
          <p>{topics.length ? `${plural(topics.length, "topic")} from ${plural(notes.length, "note")}` : "No topics yet"}</p>
        </div>
        <div className="tabs" role="tablist" aria-label="Library sections">
          {(["topics", "notes"] as const).map(t => (
            <button
              key={t}
              role="tab"
              aria-selected={tab === t}
              className={tab === t ? "on" : ""}
              onClick={() => setTab(t)}
            >
              {t === "topics" ? "Topics" : "Notes"}
              <span className="count">{t === "topics" ? topics.length : notes.length}</span>
            </button>
          ))}
        </div>
        <input
          className="search"
          type="search"
          placeholder={tab === "topics" ? "Find a topic" : "Find a note"}
          aria-label={tab === "topics" ? "Find a topic" : "Find a note"}
          value={filter}
          onChange={e => setFilter(e.target.value)}
        />
        {tab === "topics" ? (
          <ul className="topics">
            {topicList.map(t => (
              <li key={t.slug} className={t.slug === topic?.slug ? "on" : ""}>
                <a href={topicHref(t.slug)} aria-current={t.slug === topic?.slug ? "page" : undefined}>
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
            {!topicList.length && topics.length > 0 && <li className="t-meta empty-row">No topics match.</li>}
          </ul>
        ) : (
          <ul className="topics notes-list">
            {untagged > 0 && !filter && <li className="t-meta empty-row">{plural(untagged, "note")} without tags yet</li>}
            {noteList.map(n => (
              <li key={n.name} className={n.name === note?.name ? "on" : ""}>
                <a href={noteHref(n.name)} aria-current={n.name === note?.name ? "page" : undefined}>
                  <span className="file-ico" aria-hidden="true">
                    {isPlainText(n.name) ? "TXT" : "MD"}
                  </span>
                  <div className="t-text">
                    <div className="t-title">{digestByNote.get(n.name)?.title ?? n.name}</div>
                    {digestByNote.has(n.name) && <div className="t-meta t-file">{n.name}</div>}
                    <div className="t-meta">{n.addedAt ? `Added ${fmtDate(n.addedAt)}` : "Not committed yet"}</div>
                    <div className="tag-row">
                      {n.tags.length ? n.tags.map(tag => <span key={tag} className="tag">#{tag}</span>) : <span className="tag none">Untagged</span>}
                    </div>
                  </div>
                </a>
              </li>
            ))}
            {!notes.length && <li className="t-meta empty-row">No notes yet</li>}
            {!noteList.length && notes.length > 0 && <li className="t-meta empty-row">No notes match.</li>}
          </ul>
        )}
      </aside>
      <main ref={mainRef}>
        {topic ? (
          <TopicView topic={topic} noteByName={noteByName} mainRef={mainRef} />
        ) : note ? (
          <NoteView note={note} digest={digestByNote.get(note.name) ?? null} topicBySlug={topicBySlug} mainRef={mainRef} />
        ) : (
          <Empty notes={tab === "notes"} />
        )}
      </main>
    </div>
  );
}

function Empty({ notes }: { notes: boolean }) {
  return (
    <div className="empty">
      <div className="drop">
        <Dither seed="reading-library" w={120} h={48} className="d-hero" />
        <h2>{notes ? "Pick a note" : "Pick a topic"}</h2>
        <p>
          {notes
            ? "The notes each topic page was built from, each with a readable version and the original."
            : "Notes on the same subject are merged into one page you can read and print."}
        </p>
      </div>
    </div>
  );
}

function Toc({ items, onGo }: { items: TocItem[]; onGo: (id: string) => void }) {
  if (items.length < 2) return null;
  const groups = groupToc(items);
  const link = (it: TocItem) => (
    <a
      href={`#${it.id}`}
      onClick={e => {
        e.preventDefault();
        onGo(it.id);
      }}
    >
      <span className="num">{it.num}</span>
      <span className="txt">{it.text}</span>
      {it.minutes != null && <span className="min no-print">{it.minutes} min</span>}
    </a>
  );
  return (
    <nav className="toc" aria-label="Contents">
      <h2>Contents</h2>
      <ol>
        {groups.map(g => (
          <li key={g.head.id}>
            {link(g.head)}
            {g.subs.length > 0 && (
              <ol>
                {g.subs.map(s => (
                  <li key={s.id}>{link(s)}</li>
                ))}
              </ol>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/** Groups ### items under their ##. */
function groupToc(items: TocItem[]) {
  const groups: { head: TocItem; subs: TocItem[] }[] = [];
  for (const it of items) {
    if (it.level === 2 || !groups.length) groups.push({ head: it, subs: [] });
    else groups[groups.length - 1].subs.push(it);
  }
  return groups;
}

/** Compact contents that follows the reader: the current section is highlighted and its subsections shown. */
function LiveToc({ items, active, onGo, className }: { items: TocItem[]; active: string | null; onGo: (id: string) => void; className: string }) {
  const groups = groupToc(items);
  const activeGroup = groups.find(g => g.head.id === active || g.subs.some(s => s.id === active))?.head.id ?? null;
  const link = (it: TocItem, on: boolean) => (
    <a
      href={`#${it.id}`}
      className={on ? "on" : undefined}
      aria-current={on ? "location" : undefined}
      onClick={e => {
        e.preventDefault();
        onGo(it.id);
      }}
    >
      <span className="num">{it.num}</span>
      <span className="txt">{it.text}</span>
    </a>
  );
  return (
    <nav className={`live-toc no-print ${className}`} aria-label="Contents">
      <p className="live-head">Contents</p>
      <ol>
        {groups.map(g => (
          <li key={g.head.id} className={g.head.id === activeGroup ? "open" : undefined}>
            {link(g.head, g.head.id === active || (g.head.id === activeGroup && !g.subs.some(s => s.id === active)))}
            {g.head.id === activeGroup && g.subs.length > 0 && (
              <ol>
                {g.subs.map(sub => (
                  <li key={sub.id}>{link(sub, sub.id === active)}</li>
                ))}
              </ol>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/** Tracks which heading the reader is in and how far through the article they are. */
function useReadingPosition(mainRef: React.RefObject<HTMLElement | null>, toc: TocItem[], key: string) {
  const [active, setActive] = useState<string | null>(null);
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const main = mainRef.current;
    if (!main) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const top = main.getBoundingClientRect().top + (main.querySelector<HTMLElement>(".toolbar")?.offsetHeight ?? 0) + 32;
      let current: string | null = null;
      for (const it of toc) {
        const el = document.getElementById(it.id);
        if (el && el.getBoundingClientRect().top <= top) current = it.id;
      }
      setActive(current);
      const art = main.querySelector<HTMLElement>("article");
      if (art) {
        const r = art.getBoundingClientRect();
        const span = r.height - (main.clientHeight - (top - main.getBoundingClientRect().top));
        setProgress(span > 0 ? Math.min(1, Math.max(0, (top - r.top) / span)) : 1);
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    main.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      main.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [mainRef, toc, key]);
  return { active, progress };
}

/** What the reader shows: a topic page or a note's readable version. */
interface ReadDoc {
  /** Changes when the page changes; resets the contents popup and scroll tracking. */
  key: string;
  eyebrow: string;
  title: string;
  summary: string;
  takeaways: string[];
  markdown: string;
  /** Note names for [[n]] markers (topics only). */
  sources: string[];
  /** Banner seed. */
  seed: string;
}

/** The shared reading layout: toolbar with contents and progress, banner, header, takeaways, contents and body. */
function Reader({
  doc,
  mainRef,
  toolbar,
  chips,
  after,
}: {
  doc: ReadDoc;
  mainRef: React.RefObject<HTMLElement | null>;
  toolbar: React.ReactNode;
  chips: React.ReactNode;
  after?: React.ReactNode;
}) {
  const toc = useMemo(() => tocFromBody(doc.markdown), [doc.markdown]);
  const html = useMemo(() => addHeadingIds(bodyToHtml(doc.markdown, doc.sources, true), toc), [doc.markdown, doc.sources, toc]);
  const minutes = useMemo(() => readMinutes(doc.markdown), [doc.markdown]);

  const { active, progress } = useReadingPosition(mainRef, toc, doc.key);
  const [tocOpen, setTocOpen] = useState(false);
  useEffect(() => setTocOpen(false), [doc.key]);
  useEffect(() => {
    if (!tocOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setTocOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [tocOpen]);

  // Hash routes own location.hash, so contents links scroll the main pane instead of navigating.
  const go = (id: string) => {
    setTocOpen(false);
    const el = document.getElementById(id);
    const main = mainRef.current;
    if (!el || !main) return;
    const bar = main.querySelector<HTMLElement>(".toolbar")?.offsetHeight ?? 0;
    main.scrollTo({ top: el.getBoundingClientRect().top - main.getBoundingClientRect().top + main.scrollTop - bar - 16, behavior: "smooth" });
  };

  return (
    <>
      <div className="toolbar">
        {toolbar}
        <span className="spacer" />
        {toc.length > 1 && (
          <button className="btn toc-btn" aria-expanded={tocOpen} onClick={() => setTocOpen(o => !o)}>
            Contents
          </button>
        )}
        <button className="btn" onClick={() => window.print()}>
          Print
        </button>
        <div className="progress" aria-hidden="true">
          <span style={{ transform: `scaleX(${progress})` }} />
        </div>
        {tocOpen && <LiveToc items={toc} active={active} onGo={go} className="toc-pop" />}
      </div>
      <div className="read-wrap">
      <div className="read-col">
      <div className="sheet">
        <Dither seed={doc.seed} w={192} h={44} className="d-banner" />
        <article>
          <header className="art-head">
            <p className="eyebrow">{doc.eyebrow}</p>
            <h1 className="title">
              <span>{doc.title}</span>
            </h1>
            {doc.summary && <p className="lede">{doc.summary}</p>}
            <ul className="meta-chips no-print">
              {chips}
              <li>{minutes} min read</li>
              {toc.length > 0 && <li>{plural(toc.filter(t => t.level === 2).length, "section")}</li>}
            </ul>
          </header>
          {doc.takeaways.length > 0 && (
            <section className="takeaways" aria-label="Key takeaways">
              <h2>Key takeaways</h2>
              <ul>
                {doc.takeaways.map((t, i) => (
                  <li key={i} dangerouslySetInnerHTML={{ __html: inlineToHtml(t) }} />
                ))}
              </ul>
            </section>
          )}
          <Toc items={toc} onGo={go} />
          <div className="body" dangerouslySetInnerHTML={{ __html: html }} />
        </article>
      </div>
      {after}
      </div>
      {toc.length > 1 && <LiveToc items={toc} active={active} onGo={go} className="rail" />}
      </div>
    </>
  );
}

function TopicView({
  topic,
  noteByName,
  mainRef,
}: {
  topic: Topic;
  noteByName: Map<string, Note>;
  mainRef: React.RefObject<HTMLElement | null>;
}) {
  const sources = topic.sources.map(name => noteByName.get(name)).filter((n): n is Note => !!n);
  const [openRaw, setOpenRaw] = useState<Set<string>>(new Set());
  useEffect(() => setOpenRaw(new Set()), [topic.slug]);
  const doc = useMemo<ReadDoc>(
    () => ({ key: `t:${topic.slug}`, eyebrow: "Topic", title: topic.title, summary: topic.summary, takeaways: topic.takeaways, markdown: topic.markdown, sources: topic.sources, seed: topic.slug }),
    [topic],
  );

  const toggle = (name: string) =>
    setOpenRaw(prev => {
      const next = new Set(prev);
      if (next.has(name)) next.delete(name);
      else next.add(name);
      return next;
    });

  return (
    <Reader
      doc={doc}
      mainRef={mainRef}
      toolbar={
        <a className="btn back" href="#/">
          Topics
        </a>
      }
      chips={
        <>
          <li className="tag-chip">#{topic.slug}</li>
          <li>{plural(sources.length, "note")}</li>
          {topic.updated && <li>Updated {fmtDate(topic.updated)}</li>}
        </>
      }
      after={
        <section className="sources no-print" aria-label="Source notes">
          <h2>Built from {plural(sources.length, "note")} (not printed)</h2>
          {sources.map(n => (
            <div className="src-row" key={n.name}>
              <a className="name" href={noteHref(n.name)}>
                {n.name}
              </a>
              {n.addedAt && <span className="date">added {fmtDate(n.addedAt)}</span>}
              <button className="linkbtn" onClick={() => toggle(n.name)} aria-expanded={openRaw.has(n.name)}>
                {openRaw.has(n.name) ? "Hide" : "View"}
              </button>
              {openRaw.has(n.name) && <pre className="raw">{n.content}</pre>}
            </div>
          ))}
        </section>
      }
    />
  );
}

/** Tag chips for a note, each linking to its topic page when one exists. */
function NoteTagChips({ note, topicBySlug }: { note: Note; topicBySlug: Map<string, Topic> }) {
  return (
    <>
      {note.tags.length === 0 && <li>Untagged</li>}
      {note.tags.map(tag => {
        const t = topicBySlug.get(tag);
        return (
          <li key={tag} className="tag-chip">
            {t ? <a href={topicHref(t.slug)} title={t.title}>#{tag}</a> : <span title="No topic page yet">#{tag}</span>}
          </li>
        );
      })}
    </>
  );
}

function NoteView({
  note,
  digest,
  topicBySlug,
  mainRef,
}: {
  note: Note;
  digest: Digest | null;
  topicBySlug: Map<string, Topic>;
  mainRef: React.RefObject<HTMLElement | null>;
}) {
  const [readable, setReadable] = useState(!!digest);
  useEffect(() => setReadable(!!digest), [note.name, digest]);
  const plainOnly = isPlainText(note.name);
  const [plain, setPlain] = useState(plainOnly);
  useEffect(() => setPlain(plainOnly), [note.name, plainOnly]);
  const html = useMemo(() => (plainOnly ? "" : noteToHtml(note.content)), [note, plainOnly]);
  const minutes = useMemo(() => readMinutes(note.content), [note]);
  const doc = useMemo<ReadDoc | null>(
    () =>
      digest && {
        key: `n:${note.name}`,
        eyebrow: "Source note",
        title: digest.title,
        summary: digest.summary,
        takeaways: digest.takeaways,
        markdown: digest.markdown,
        sources: [],
        seed: note.name,
      },
    [digest, note.name],
  );

  const back = (
    <a className="btn back" href="#/">
      Notes
    </a>
  );
  const versions = digest && (
    <div className="seg" role="group" aria-label="Version">
      <button className={readable ? "on" : ""} aria-pressed={readable} onClick={() => setReadable(true)}>
        Readable
      </button>
      <button className={!readable ? "on" : ""} aria-pressed={!readable} onClick={() => setReadable(false)}>
        Original
      </button>
    </div>
  );

  if (doc && readable)
    return (
      <Reader
        doc={doc}
        mainRef={mainRef}
        toolbar={
          <>
            {back}
            {versions}
          </>
        }
        chips={
          <>
            <li className="file-chip" title="Original note">{note.name}</li>
            <NoteTagChips note={note} topicBySlug={topicBySlug} />
            {note.addedAt && <li>Added {fmtDate(note.addedAt)}</li>}
          </>
        }
      />
    );

  return (
    <>
      <div className="toolbar">
        {back}
        {versions}
        {!plainOnly && (
          <div className="seg" role="group" aria-label="Show note as">
            <button className={!plain ? "on" : ""} aria-pressed={!plain} onClick={() => setPlain(false)}>
              Rendered
            </button>
            <button className={plain ? "on" : ""} aria-pressed={plain} onClick={() => setPlain(true)}>
              Plain text
            </button>
          </div>
        )}
        <span className="spacer" />
        <button className="btn" onClick={() => window.print()}>
          Print
        </button>
      </div>
      <div className="sheet note-sheet">
        <article>
          <header className="art-head">
            <p className="eyebrow">{digest ? "Original note" : "Source note"}</p>
            <h1 className="title note-title">
              <span>{note.name}</span>
            </h1>
            <ul className="meta-chips no-print">
              <NoteTagChips note={note} topicBySlug={topicBySlug} />
              {note.addedAt && <li>Added {fmtDate(note.addedAt)}</li>}
              <li>{minutes} min read</li>
            </ul>
          </header>
          {plain ? <pre className="raw-full">{note.content}</pre> : <div className="body note-body" dangerouslySetInnerHTML={{ __html: html }} />}
        </article>
      </div>
    </>
  );
}
