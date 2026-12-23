export interface StoryLayoutInput {
  viewportWidth: number;
  viewportHeight: number;
  containerMaxWidth: number;
  headerHeight: number;
}

export interface StoryLayout {
  contentWidth: number;
  left: number;
  width: number;
  height: number;
}

const ROOT_FONT_SIZE = 16;
const MIN_GUTTER = 1.25 * ROOT_FONT_SIZE;
const MAX_GUTTER = 5 * ROOT_FONT_SIZE;
const NUMBER_COLUMN = 2.5 * ROOT_FONT_SIZE;
const COPY_GAP = ROOT_FONT_SIZE;
const STAGE_GAP = 3 * ROOT_FONT_SIZE;
const VERTICAL_ALLOWANCE = 8 * ROOT_FONT_SIZE;

function clamp(minimum: number, value: number, maximum: number) {
  return Math.min(Math.max(value, minimum), maximum);
}

function roundPixel(value: number) {
  return Number(value.toFixed(2));
}

function validateInput(input: StoryLayoutInput) {
  const values = Object.values(input);
  if (values.some((value) => !Number.isFinite(value))) {
    throw new Error("Story viewport geometry must be finite");
  }
  if (
    input.viewportWidth <= 0 ||
    input.viewportHeight <= 0 ||
    input.containerMaxWidth <= 0
  ) {
    throw new Error("Story viewport geometry must be positive");
  }
  if (input.headerHeight < 0 || input.headerHeight >= input.viewportHeight) {
    throw new Error("Story header must fit inside the viewport");
  }
}

export function calculateStoryLayout(input: StoryLayoutInput): StoryLayout {
  validateInput(input);
  const gutter = clamp(MIN_GUTTER, input.viewportWidth * 0.05, MAX_GUTTER);
  const containerWidth = Math.min(input.viewportWidth, input.containerMaxWidth);
  const contentLeft = (input.viewportWidth - containerWidth) / 2 + gutter;
  const contentWidth = clamp(
    18 * ROOT_FONT_SIZE,
    input.viewportWidth * 0.24,
    24 * ROOT_FONT_SIZE
  );
  const left = contentLeft + NUMBER_COLUMN + COPY_GAP + contentWidth + STAGE_GAP;
  const width = input.viewportWidth - left;
  const availableHeight = input.viewportHeight - input.headerHeight - VERTICAL_ALLOWANCE;
  if (width <= 0 || availableHeight <= 0) {
    throw new Error("Story viewport is too small for the layout");
  }
  return {
    contentWidth: roundPixel(contentWidth),
    left: roundPixel(left),
    width: roundPixel(width),
    height: roundPixel(Math.min((width * 9) / 16, availableHeight)),
  };
}
