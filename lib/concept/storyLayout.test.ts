import { describe, expect, it } from "vitest";

import { calculateStoryLayout } from "./storyLayout";

describe("calculateStoryLayout", () => {
  it.each([
    [1024, 600, 288, 443.2, 580.8, 326.7],
    [1280, 720, 307.2, 515.2, 764.8, 430.2],
    [1366, 700, 327.84, 583.14, 782.86, 440.36],
    [1440, 900, 345.6, 641.6, 798.4, 449.1],
    [1920, 1080, 384, 928, 992, 558],
    [2560, 1440, 384, 1248, 1312, 738],
  ])(
    "keeps the copy and image usable at %sx%s",
    (width, height, contentWidth, left, stageWidth, stageHeight) => {
      expect(
        calculateStoryLayout({
          viewportWidth: width,
          viewportHeight: height,
          containerMaxWidth: 1200,
          headerHeight: 64,
        })
      ).toEqual({ contentWidth, left, width: stageWidth, height: stageHeight });
    }
  );

  it("caps image height in a short viewport without shrinking its width", () => {
    expect(
      calculateStoryLayout({
        viewportWidth: 1440,
        viewportHeight: 600,
        containerMaxWidth: 1200,
        headerHeight: 64,
      })
    ).toEqual({
      contentWidth: 345.6,
      left: 641.6,
      width: 798.4,
      height: 408,
    });
  });

  it("rejects geometry that cannot contain the story", () => {
    expect(() =>
      calculateStoryLayout({
        viewportWidth: 0,
        viewportHeight: 900,
        containerMaxWidth: 1200,
        headerHeight: 64,
      })
    ).toThrow(/viewport/i);
  });
});
