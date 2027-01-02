import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { existingMobileVideoSrc } from "./server";

describe("existingMobileVideoSrc", () => {
  let videosDir: string;

  beforeEach(() => {
    videosDir = mkdtempSync(join(tmpdir(), "hero-video-"));
    writeFileSync(join(videosDir, "fixture-720.mp4"), "");
  });

  afterEach(() => {
    rmSync(videosDir, { recursive: true, force: true });
  });

  it("returns the mobile URL when its file exists", () => {
    expect(existingMobileVideoSrc("/videos/fixture.mp4", videosDir)).toBe("/videos/fixture-720.mp4");
  });

  it("returns undefined when its file is missing", () => {
    expect(existingMobileVideoSrc("/videos/missing.mp4", videosDir)).toBeUndefined();
  });

  it("rejects paths outside /videos/", () => {
    expect(existingMobileVideoSrc("/images/hero.mp4", videosDir)).toBeUndefined();
    expect(existingMobileVideoSrc("/hero.mp4", videosDir)).toBeUndefined();
  });

  it("rejects paths containing traversal segments", () => {
    expect(existingMobileVideoSrc("/videos/../hero.mp4", videosDir)).toBeUndefined();
    expect(existingMobileVideoSrc("/videos/sub/../hero.mp4", videosDir)).toBeUndefined();
  });

  it("rejects nested paths that do not map to the videos directory root", () => {
    expect(existingMobileVideoSrc("/videos/sub/fixture.mp4", videosDir)).toBeUndefined();
  });
});
