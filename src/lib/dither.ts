// Seeded, 1-bit dithered landscapes for topics. Pure and browser-safe: no fetch, no fs.
// The output is an SVG used as a CSS mask, so the visible colour comes from var(--ink).

// 8x8 Bayer matrix, normalised to thresholds in (0, 1).
const BAYER = [
  0, 32, 8, 40, 2, 34, 10, 42, 48, 16, 56, 24, 50, 18, 58, 26, 12, 44, 4, 36, 14, 46, 6, 38, 60, 28, 52, 20, 62, 30, 54, 22,
  3, 35, 11, 43, 1, 33, 9, 41, 51, 19, 59, 27, 49, 17, 57, 25, 15, 47, 7, 39, 13, 45, 5, 37, 63, 31, 55, 23, 61, 29, 53, 21,
].map(v => (v + 0.5) / 64);

function hash(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
}

function rng(seed: number): () => number {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const clamp = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);

/** Returns a function giving ink density (0 = paper, 1 = ink) at normalised x, y in [0, 1].
 *  `aspect` is width / height, so the sun stays round at any size. */
export function scene(seed: string, aspect = 1, rows = 48): (x: number, y: number) => number {
  const r = rng(hash(seed));
  const night = r() < 0.4;
  const horizon = 0.42 + r() * 0.16;
  // Sun radius is in height units.
  const sun = { x: 0.18 + r() * 0.64, y: 0.2 + r() * (horizon - 0.34), r: 0.1 + r() * 0.05 };
  const crescent = night ? { dx: (r() < 0.5 ? -1 : 1) * sun.r * 0.55, dy: -sun.r * 0.25 } : null;
  const skyTop = night ? 0.7 : 0.26;
  const skyLow = night ? 0.38 : 0;
  const ridge = 1.05 / rows; // a one-cell ink line along each hilltop
  const starSeed = hash(seed + ":stars");

  const layers = [0.3, 0.55, 0.8].map((tone, i) => {
    const waves = [0, 1, 2].map(k => ({
      f: (1.5 + r() * 2.5) * (k + 1),
      p: r() * Math.PI * 2,
      a: (0.13 - k * 0.04) * (0.6 + r() * 0.6),
    }));
    return { base: horizon + i * ((1 - horizon) / 3.4), tone, waves };
  });

  return (x, y) => {
    // Hills, front layer drawn last so it wins.
    let v = -1;
    for (const L of layers) {
      let edge = L.base;
      for (const w of L.waves) edge -= w.a * Math.sin(x * w.f * Math.PI + w.p);
      if (y >= edge) v = y - edge < ridge ? 1 : clamp(L.tone + (y - edge) * 0.3);
    }
    if (v >= 0) return v;

    // Sky: a vertical gradient toward the horizon.
    const t = clamp(y / horizon);
    v = skyTop + (skyLow - skyTop) * t;

    // Sun (paper disc with a soft halo) or crescent moon.
    const dx = (x - sun.x) * aspect;
    const dy = y - sun.y;
    const d = Math.hypot(dx, dy);
    if (crescent) {
      const inMoon = d < sun.r && Math.hypot(dx - crescent.dx, dy - crescent.dy) > sun.r * 0.85;
      if (inMoon) return 0;
      v -= clamp(1 - d / (sun.r * 2.4)) * 0.3;
      // Sparse stars, fixed per seed and position.
      const cell = hash(`${starSeed}:${Math.floor(x * 97)}:${Math.floor(y * 61)}`) % 1000;
      if (cell < 6 && y < horizon - 0.05) return 0;
    } else {
      if (d < sun.r) return 0;
      if (d < sun.r * 1.35) return clamp(v + 0.25); // a thin darker ring sets the disc off
      v -= clamp(1 - d / (sun.r * 3)) * 0.2;
    }
    return clamp(v);
  };
}

/** Ordered-dithers a scene onto a w x h grid. Returns rows of booleans (true = ink). */
export function ditherGrid(seed: string, w: number, h: number): boolean[][] {
  const f = scene(seed, w / h, h);
  const rows: boolean[][] = [];
  for (let y = 0; y < h; y++) {
    const row: boolean[] = [];
    for (let x = 0; x < w; x++) row.push(f((x + 0.5) / w, (y + 0.5) / h) > BAYER[(y % 8) * 8 + (x % 8)]);
    rows.push(row);
  }
  return rows;
}

/** A 1-bit SVG of the dithered scene, one path of horizontal runs. */
export function ditherSvg(seed: string, w: number, h: number): string {
  const grid = ditherGrid(seed, w, h);
  let d = "";
  grid.forEach((row, y) => {
    let x = 0;
    while (x < w) {
      if (!row[x]) {
        x++;
        continue;
      }
      const start = x;
      while (x < w && row[x]) x++;
      d += `M${start} ${y}h${x - start}v1h${start - x}z`;
    }
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" shape-rendering="crispEdges"><path d="${d}"/></svg>`;
}

const cache = new Map<string, string>();

/** CSS url() value for use as mask-image. Cached per seed and size. */
export function ditherMaskUrl(seed: string, w: number, h: number): string {
  const key = `${seed}|${w}|${h}`;
  let url = cache.get(key);
  if (!url) {
    url = `url("data:image/svg+xml,${encodeURIComponent(ditherSvg(seed, w, h))}")`;
    cache.set(key, url);
  }
  return url;
}
