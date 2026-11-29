import { describe, expect, it } from "vitest";
import { ditherGrid, ditherMaskUrl, ditherSvg } from "../src/lib/dither.ts";

describe("dither", () => {
  it("is deterministic for a seed", () => {
    expect(ditherSvg("http-caching", 64, 16)).toBe(ditherSvg("http-caching", 64, 16));
  });

  it("differs between seeds", () => {
    expect(ditherSvg("http-caching", 64, 16)).not.toBe(ditherSvg("the-ai-organization", 64, 16));
  });

  it("produces a grid of the requested size with both ink and paper", () => {
    const g = ditherGrid("designing-machine-learning-systems", 48, 20);
    expect(g).toHaveLength(20);
    expect(g.every(r => r.length === 48)).toBe(true);
    const ink = g.flat().filter(Boolean).length;
    expect(ink).toBeGreaterThan(48 * 20 * 0.1);
    expect(ink).toBeLessThan(48 * 20 * 0.9);
  });

  it("returns a CSS url with an encoded svg", () => {
    const u = ditherMaskUrl("x", 8, 8);
    expect(u.startsWith('url("data:image/svg+xml,')).toBe(true);
    expect(u).not.toContain("<");
  });
});
