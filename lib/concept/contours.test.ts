import { describe, expect, it } from "vitest";

import { generateContours, type ContourOptions } from "./contours";

const options: ContourOptions = {
  seed: 2019,
  rings: 7,
  center: { x: 320, y: 220 },
  radius: { min: 42, max: 190 },
  roughness: 0.13,
  points: 32,
  viewBox: { width: 640, height: 440 },
};

function coordinates(path: string) {
  const values = path.match(/-?\d+(?:\.\d+)?/g)?.map(Number) ?? [];
  return Array.from({ length: values.length / 2 }, (_, index) => ({
    x: values[index * 2],
    y: values[index * 2 + 1],
  }));
}

function averageRadius(path: string) {
  const points = coordinates(path);
  return (
    points.reduce(
      (sum, point) =>
        sum +
        Math.hypot(point.x - options.center.x, point.y - options.center.y),
      0
    ) / points.length
  );
}

describe("generateContours", () => {
  it("returns identical paths for identical input without mutating it", () => {
    const snapshot = structuredClone(options);

    expect(generateContours(options)).toEqual(generateContours(options));
    expect(options).toEqual(snapshot);
  });

  it("changes the paths when the seed changes", () => {
    expect(generateContours(options)).not.toEqual(
      generateContours({ ...options, seed: 2020 })
    );
  });

  it("returns one closed SVG path per requested ring", () => {
    const paths = generateContours(options);

    expect(paths).toHaveLength(options.rings);
    paths.forEach((path) => {
      expect(path).toMatch(/^M/);
      expect(path).toMatch(/Z$/);
    });
  });
});

describe("generateContours geometry", () => {
  it("keeps every coordinate finite and near the viewBox", () => {
    const margin =
      Math.max(options.viewBox.width, options.viewBox.height) * 0.1;

    generateContours(options)
      .flatMap(coordinates)
      .forEach(({ x, y }) => {
        expect(Number.isFinite(x)).toBe(true);
        expect(Number.isFinite(y)).toBe(true);
        expect(x).toBeGreaterThanOrEqual(-margin);
        expect(x).toBeLessThanOrEqual(options.viewBox.width + margin);
        expect(y).toBeGreaterThanOrEqual(-margin);
        expect(y).toBeLessThanOrEqual(options.viewBox.height + margin);
      });
  });

  it("nests rings from smaller to larger average radius", () => {
    const radii = generateContours(options).map(averageRadius);

    expect(radii.at(-1)).toBeGreaterThan(radii[0]);
    radii
      .slice(1)
      .forEach((radius, index) => expect(radius).toBeGreaterThan(radii[index]));
  });

  it("rejects invalid ring and sample counts", () => {
    expect(() => generateContours({ ...options, rings: 0 })).toThrow(/rings/i);
    expect(() => generateContours({ ...options, points: 2 })).toThrow(
      /points/i
    );
  });
});
