import { describe, expect, it } from "vitest";

import { getHeroInitialInsets, isHeroCoveringHeader } from "./heroGeometry";

describe("getHeroInitialInsets", () => {
  it.each([
    [1440, 900, 64, { top: 294.8, right: 0, bottom: 230.8, left: 691.2 }],
    [1920, 1080, 64, { top: 322.4, right: 0, bottom: 258.4, left: 921.6 }],
    [1024, 768, 64, { top: 282.88, right: 0, bottom: 218.88, left: 491.52 }],
  ])(
    "creates a right-aligned 2:1 window at %sx%s",
    (width, height, headerHeight, expected) => {
      expect(getHeroInitialInsets(width, height, headerHeight)).toEqual(
        expected
      );
    }
  );

  it("shrinks the window when the visible height cannot fit it", () => {
    expect(getHeroInitialInsets(1440, 320, 64)).toEqual({
      top: 64,
      right: 0,
      bottom: 0,
      left: 928,
    });
  });

  it("rejects invalid viewport geometry", () => {
    expect(() => getHeroInitialInsets(0, 900, 64)).toThrow(/viewport/i);
    expect(() => getHeroInitialInsets(1440, 64, 64)).toThrow(/header/i);
  });
});

describe("isHeroCoveringHeader", () => {
  it("requires the image to cover the full header rectangle", () => {
    expect(
      isHeroCoveringHeader(
        { top: 0, right: 1440, bottom: 900, left: 0 },
        1440,
        64
      )
    ).toBe(true);
    expect(
      isHeroCoveringHeader(
        { top: 1, right: 1440, bottom: 900, left: 0 },
        1440,
        64
      )
    ).toBe(false);
    expect(
      isHeroCoveringHeader(
        { top: 0, right: 1440, bottom: 900, left: 1 },
        1440,
        64
      )
    ).toBe(false);
    expect(
      isHeroCoveringHeader(
        { top: -120, right: 1440, bottom: 40, left: 0 },
        1440,
        64
      )
    ).toBe(false);
  });
});
