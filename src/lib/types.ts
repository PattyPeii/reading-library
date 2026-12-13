export interface Note {
  /** Filename inside content/notes, e.g. "caching-notes.md". Unique. */
  name: string;
  /** Note text with any frontmatter removed. */
  content: string;
  /** Tags from the note's frontmatter (`tags:`), in file order. Each tag is a topic slug. */
  tags: string[];
  /** ISO date (YYYY-MM-DD) of the commit that added the note, or null if unknown. */
  addedAt: string | null;
  /** Slugs of the topics that list this note as a source (a note can feed several topics). */
  topicSlugs: string[];
}

export interface Topic {
  /** Filename without extension, e.g. "http-caching". This is also the tag the topic collects. */
  slug: string;
  title: string;
  summary: string;
  /** YYYY-MM-DD, or null if not given. */
  updated: string | null;
  /** Note filenames, numbered 1..n in this order by the [[n]] markers. */
  sources: string[];
  /** Short key points shown in a box under the summary (inline Markdown). Empty if not given. */
  takeaways: string[];
  /** Markdown body, markers still present. */
  markdown: string;
}

/** A readable English version of one note, written in the same format as a topic page. */
export interface Digest {
  /** Filename inside content/digests, e.g. "caching-notes.md". */
  file: string;
  /** Filename of the note in content/notes that this digest rewrites. */
  note: string;
  title: string;
  summary: string;
  /** YYYY-MM-DD, or null if not given. */
  updated: string | null;
  /** Short key points shown in a box under the summary (inline Markdown). Empty if not given. */
  takeaways: string[];
  /** Markdown body. */
  markdown: string;
}

export interface Library {
  /** Sorted by updated desc, then title. */
  topics: Topic[];
  /** Sorted by name. */
  notes: Note[];
  /** Sorted by file name. At most one per note. */
  digests: Digest[];
}

export interface Issue {
  file: string;
  message: string;
}

export interface Validation {
  errors: Issue[];
  warnings: Issue[];
}
