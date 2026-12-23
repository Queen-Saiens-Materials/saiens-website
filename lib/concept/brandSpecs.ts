export interface SlabDimensions {
  width: number;
  height: number;
  unit: "cm";
  label: string;
}

const SLAB_SPEC_PATTERN =
  /^\s*(\d+(?:\.\d+)?)\s*[x×]\s*(\d+(?:\.\d+)?)\s*(cm)\s*$/i;

export function formatMeasurements(value: string): string {
  return value.replace(/(\d+(?:\.\d+)?)\s*cm/gi, "$1\u00a0cm");
}

export function parseSlabSpec(spec: string): SlabDimensions | null {
  const match = SLAB_SPEC_PATTERN.exec(spec);
  if (!match) return null;

  const width = Number(match[1]);
  const height = Number(match[2]);
  if (
    !Number.isFinite(width) ||
    !Number.isFinite(height) ||
    width <= 0 ||
    height <= 0
  ) {
    return null;
  }

  return {
    width,
    height,
    unit: "cm",
    label: `${width}\u00a0×\u00a0${height}\u00a0cm`,
  };
}
