import { describe, expect, it } from "vitest";

import { cropStyle } from "./cropStyle";
import type { ResponsiveImageCrop } from "./content";

describe("cropStyle", () => {
  it("writes mobile and desktop crops only to source variables", () => {
    const crop: ResponsiveImageCrop = {
      desktop: { aspect: "16 / 9", focus: { x: 68, y: 50, zoom: 1.15 } },
      mobile: { aspect: "4 / 5", focus: { x: 60, y: 45, zoom: 1 } },
    };

    const style = cropStyle(crop);

    expect(style).toMatchObject({
      "--cx-image-aspect-m": "4 / 5",
      "--cx-image-x-m": "60%",
      "--cx-image-y-m": "45%",
      "--cx-image-zoom-m": 1,
      "--cx-image-aspect-d": "16 / 9",
      "--cx-image-x-d": "68%",
      "--cx-image-y-d": "50%",
      "--cx-image-zoom-d": 1.15,
    });
    [
      "--cx-image-aspect",
      "--cx-image-x",
      "--cx-image-y",
      "--cx-image-zoom",
    ].forEach((property) => expect(style).not.toHaveProperty(property));
  });

  it("copies the mobile crop from desktop when no mobile crop is set", () => {
    const style = cropStyle({
      desktop: { focus: { x: 42, y: 76, zoom: 1.3 } },
    });

    expect(style).toMatchObject({
      "--cx-image-aspect-m": "auto",
      "--cx-image-x-m": "42%",
      "--cx-image-y-m": "76%",
      "--cx-image-zoom-m": 1.3,
      "--cx-image-aspect-d": "auto",
      "--cx-image-x-d": "42%",
      "--cx-image-y-d": "76%",
      "--cx-image-zoom-d": 1.3,
    });
  });
});
