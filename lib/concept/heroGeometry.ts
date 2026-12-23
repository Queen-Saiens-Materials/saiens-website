export interface RectangleEdges {
  top: number;
  right: number;
  bottom: number;
  left: number;
}

const HERO_WIDTH_RATIO = 0.52;
const HERO_ASPECT_RATIO = 2;
const COVERAGE_TOLERANCE = 0.5;

function roundPixel(value: number) {
  return Number(value.toFixed(2));
}

export function getHeroInitialInsets(
  viewportWidth: number,
  viewportHeight: number,
  headerHeight: number
): RectangleEdges {
  if (!Number.isFinite(viewportWidth) || !Number.isFinite(viewportHeight)) {
    throw new Error("Viewport dimensions must be finite");
  }
  if (viewportWidth <= 0 || viewportHeight <= 0) {
    throw new Error("Viewport dimensions must be positive");
  }
  if (
    !Number.isFinite(headerHeight) ||
    headerHeight < 0 ||
    headerHeight >= viewportHeight
  ) {
    throw new Error("Header height must fit inside the viewport");
  }

  const availableHeight = viewportHeight - headerHeight;
  const windowWidth = Math.min(
    viewportWidth * HERO_WIDTH_RATIO,
    availableHeight * HERO_ASPECT_RATIO
  );
  const windowHeight = windowWidth / HERO_ASPECT_RATIO;
  const top = headerHeight + (availableHeight - windowHeight) / 2;

  return {
    top: roundPixel(top),
    right: 0,
    bottom: roundPixel(viewportHeight - top - windowHeight),
    left: roundPixel(viewportWidth - windowWidth),
  };
}

export function isHeroCoveringHeader(
  visibleRect: RectangleEdges,
  viewportWidth: number,
  headerHeight: number
): boolean {
  return (
    visibleRect.top <= COVERAGE_TOLERANCE &&
    visibleRect.left <= COVERAGE_TOLERANCE &&
    visibleRect.right >= viewportWidth - COVERAGE_TOLERANCE &&
    visibleRect.bottom >= headerHeight - COVERAGE_TOLERANCE
  );
}
