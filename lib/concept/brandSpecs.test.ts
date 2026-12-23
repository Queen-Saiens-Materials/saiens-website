import { describe, expect, it } from "vitest";

import { formatMeasurements, parseSlabSpec } from "./brandSpecs";

describe("parseSlabSpec", () => {
  it.each([
    ["320 x 160cm", 320, 160, "320\u00a0×\u00a0160\u00a0cm"],
    ["324 x 162cm", 324, 162, "324\u00a0×\u00a0162\u00a0cm"],
  ])(
    "parses %s into its actual slab measurements",
    (spec, width, height, label) => {
      expect(parseSlabSpec(spec)).toEqual({ width, height, unit: "cm", label });
    }
  );

  it("returns null for malformed dimensions without throwing", () => {
    expect(parseSlabSpec("320cm")).toBeNull();
  });

  it("keeps every number with its unit in thickness copy", () => {
    expect(formatMeasurements("2cm（3cm可依專案詢問）")).toBe(
      "2\u00a0cm（3\u00a0cm可依專案詢問）"
    );
  });
});
