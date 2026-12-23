import { describe, expect, it } from "vitest";

import { getConceptHeaderState } from "./headerState";

const headerHeight = 64;

describe("getConceptHeaderState", () => {
  it.each([
    [0, false],
    [40, false],
    [40.01, true],
    [12_000, true],
  ])("sets scrolled at scrollY %s", (scrollY, scrolled) => {
    expect(
      getConceptHeaderState({
        scrollY,
        headerHeight,
        darkSections: [{ top: 500, bottom: 900 }],
        heroCovered: false,
      }).scrolled
    ).toBe(scrolled);
  });
});

describe("getConceptHeaderState dark surfaces", () => {
  it("detects any dark section crossing the header midpoint", () => {
    expect(
      getConceptHeaderState({
        scrollY: 100,
        headerHeight,
        darkSections: [
          { top: -500, bottom: 20 },
          { top: 31.99, bottom: 500 },
        ],
        heroCovered: false,
      }).onDark
    ).toBe(true);
  });

  it("stays light between multiple dark sections", () => {
    expect(
      getConceptHeaderState({
        scrollY: 100,
        headerHeight,
        darkSections: [
          { top: -500, bottom: 31.99 },
          { top: 32.01, bottom: 500 },
        ],
        heroCovered: false,
      }).onDark
    ).toBe(false);
  });

  it("treats the hero as dark once its image covers the header", () => {
    expect(
      getConceptHeaderState({
        scrollY: 10,
        headerHeight,
        darkSections: [],
        heroCovered: true,
      }).onDark
    ).toBe(true);
  });
});
