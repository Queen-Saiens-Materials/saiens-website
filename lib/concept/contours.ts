export interface ContourOptions {
  seed: number;
  rings: number;
  center: { x: number; y: number };
  radius: { min: number; max: number };
  roughness: number;
  points: number;
  viewBox: { width: number; height: number };
}

interface Point {
  x: number;
  y: number;
}

function assertFinite(label: string, values: number[]) {
  if (values.some((value) => !Number.isFinite(value))) {
    throw new Error(`${label} must contain finite numbers`);
  }
}

function validateOptions(options: ContourOptions) {
  if (!Number.isInteger(options.rings) || options.rings <= 0) {
    throw new Error("rings must be a positive integer");
  }
  if (!Number.isInteger(options.points) || options.points < 3) {
    throw new Error("points must be an integer of at least 3");
  }
  assertFinite("contour options", [
    options.seed,
    options.center.x,
    options.center.y,
    options.radius.min,
    options.radius.max,
    options.roughness,
    options.viewBox.width,
    options.viewBox.height,
  ]);
  if (options.radius.min <= 0 || options.radius.max <= options.radius.min) {
    throw new Error("radius must use a positive min smaller than max");
  }
  if (options.roughness < 0 || options.roughness > 0.45) {
    throw new Error("roughness must be between 0 and 0.45");
  }
  if (options.viewBox.width <= 0 || options.viewBox.height <= 0) {
    throw new Error("viewBox dimensions must be positive");
  }
}

function mulberry32(seed: number) {
  let state = seed >>> 0;
  return () => {
    state += 0x6d2b79f5;
    let value = state;
    value = Math.imul(value ^ (value >>> 15), value | 1);
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
}

function createProfile(seed: number) {
  const random = mulberry32(seed);
  return Array.from({ length: 4 }, (_, index) => ({
    frequency: index + 2,
    phase: random() * Math.PI * 2,
    amplitude: 0.52 / (index + 1) + random() * 0.08,
  }));
}

function createRingPoints(
  options: ContourOptions,
  radius: number,
  profile: ReturnType<typeof createProfile>
) {
  return Array.from({ length: options.points }, (_, index) => {
    const angle = (index / options.points) * Math.PI * 2;
    const wave = profile.reduce(
      (sum, harmonic) =>
        sum +
        Math.sin(angle * harmonic.frequency + harmonic.phase) *
          harmonic.amplitude,
      0
    );
    const shapedRadius = radius * (1 + options.roughness * wave);
    return {
      x: options.center.x + Math.cos(angle) * shapedRadius,
      y: options.center.y + Math.sin(angle) * shapedRadius,
    };
  });
}

function format(value: number) {
  return Number(value.toFixed(2)).toString();
}

function pointText(point: Point) {
  return `${format(point.x)} ${format(point.y)}`;
}

function closedCurve(points: Point[]) {
  const tension = 1 / 6;
  const segments = points.map((point, index) => {
    const previous = points[(index - 1 + points.length) % points.length];
    const next = points[(index + 1) % points.length];
    const afterNext = points[(index + 2) % points.length];
    const controlA = {
      x: point.x + (next.x - previous.x) * tension,
      y: point.y + (next.y - previous.y) * tension,
    };
    const controlB = {
      x: next.x - (afterNext.x - point.x) * tension,
      y: next.y - (afterNext.y - point.y) * tension,
    };
    return `C ${pointText(controlA)} ${pointText(controlB)} ${pointText(next)}`;
  });
  return `M ${pointText(points[0])} ${segments.join(" ")} Z`;
}

export function generateContours(options: ContourOptions) {
  validateOptions(options);
  const profile = createProfile(options.seed);
  const step =
    options.rings === 1
      ? 0
      : (options.radius.max - options.radius.min) / (options.rings - 1);

  return Array.from({ length: options.rings }, (_, index) => {
    const radius = options.radius.min + step * index;
    return closedCurve(createRingPoints(options, radius, profile));
  });
}
