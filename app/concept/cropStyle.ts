import type { CSSProperties } from "react";

import type { ResponsiveImageCrop } from "./content";

export type FocusStyle = CSSProperties &
  Record<`--cx-${string}`, string | number>;

export function cropStyle(crop: ResponsiveImageCrop): FocusStyle {
  const mobile = crop.mobile ?? crop.desktop;
  return {
    "--cx-image-aspect-m": mobile.aspect ?? "auto",
    "--cx-image-x-m": `${mobile.focus.x}%`,
    "--cx-image-y-m": `${mobile.focus.y}%`,
    "--cx-image-zoom-m": mobile.focus.zoom,
    "--cx-image-aspect-d": crop.desktop.aspect ?? "auto",
    "--cx-image-x-d": `${crop.desktop.focus.x}%`,
    "--cx-image-y-d": `${crop.desktop.focus.y}%`,
    "--cx-image-zoom-d": crop.desktop.focus.zoom,
  };
}
