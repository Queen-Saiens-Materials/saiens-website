import { describe, expect, it } from "vitest";
import { getMobileVideoSrc, selectVideoSrc, shouldAutoplay } from "./hero-video";

describe("getMobileVideoSrc", () => {
  it("derives the 720p sibling from a local MP4 path", () => {
    expect(getMobileVideoSrc("/videos/hero.mp4")).toBe("/videos/hero-720.mp4");
  });

  it("does not derive a sibling from an unsupported or unsafe path", () => {
    expect(getMobileVideoSrc("https://example.com/hero.mp4")).toBeUndefined();
    expect(getMobileVideoSrc("/videos/../hero.mp4")).toBeUndefined();
    expect(getMobileVideoSrc("/videos/hero.webm")).toBeUndefined();
  });
});

describe("shouldAutoplay", () => {
  it("plays when no motion or data saving preference is enabled", () => {
    expect(shouldAutoplay(false, false)).toBe(true);
  });

  it("uses only the poster for reduced motion or data saving", () => {
    expect(shouldAutoplay(true, false)).toBe(false);
    expect(shouldAutoplay(false, true)).toBe(false);
  });
});

describe("selectVideoSrc", () => {
  it("uses the mobile file on a small screen when available", () => {
    expect(selectVideoSrc("/videos/hero.mp4", "/videos/hero-720.mp4", true, true)).toBe("/videos/hero-720.mp4");
  });

  it("uses the original file on a large screen or when no mobile file exists", () => {
    expect(selectVideoSrc("/videos/hero.mp4", "/videos/hero-720.mp4", false, true)).toBe("/videos/hero.mp4");
    expect(selectVideoSrc("/videos/hero.mp4", undefined, true, true)).toBe("/videos/hero.mp4");
  });

  it("does not load a video when playback is disallowed", () => {
    expect(selectVideoSrc("/videos/hero.mp4", "/videos/hero-720.mp4", true, false)).toBeUndefined();
    expect(selectVideoSrc("/videos/hero.mp4", undefined, false, false)).toBeUndefined();
  });
});
