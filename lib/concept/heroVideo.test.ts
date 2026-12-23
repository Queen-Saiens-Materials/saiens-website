import { describe, expect, it } from "vitest";

import { shouldRestartHeroVideo } from "./heroVideo";

describe("shouldRestartHeroVideo", () => {
  it.each([
    [0, false],
    [27.49, false],
    [27.5, true],
    [31, true],
  ])("returns %s at %s seconds", (currentTime, expected) => {
    expect(shouldRestartHeroVideo(currentTime)).toBe(expected);
  });

  it("rejects non-finite playback positions", () => {
    expect(() => shouldRestartHeroVideo(Number.NaN)).toThrow(/time/i);
  });
});
