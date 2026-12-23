export interface ConceptHeaderStateInput {
  scrollY: number;
  headerHeight: number;
  darkSections: readonly { top: number; bottom: number }[];
  heroCovered: boolean;
}

export interface ConceptHeaderState {
  scrolled: boolean;
  onDark: boolean;
}

export function getConceptHeaderState({
  scrollY,
  headerHeight,
  darkSections,
  heroCovered,
}: ConceptHeaderStateInput): ConceptHeaderState {
  const headerMidpoint = headerHeight / 2;
  return {
    scrolled: scrollY > 40,
    onDark:
      heroCovered ||
      darkSections.some(
        ({ top, bottom }) => top <= headerMidpoint && bottom >= headerMidpoint
      ),
  };
}
