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
    expect(getConceptHeaderState({
      scrollY,
      headerHeight,
      darkTop: 500,
      darkBottom: 900,
    }).scrolled).toBe(scrolled);
  });

  it.each([
    [31.99, 500, true],
    [32, 500, true],
    [32.01, 500, false],
    [-500, 31.99, false],
    [-500, 32, true],
    [-500, 32.01, true],
  ])("detects dark section bounds %s to %s at the header midpoint", (darkTop, darkBottom, onDark) => {
    expect(getConceptHeaderState({
      scrollY: 100,
      headerHeight,
      darkTop,
      darkBottom,
    }).onDark).toBe(onDark);
  });
});
