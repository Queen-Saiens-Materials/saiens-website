export interface ConceptHeaderStateInput {
  scrollY: number;
  headerHeight: number;
  darkTop: number;
  darkBottom: number;
}

export interface ConceptHeaderState {
  scrolled: boolean;
  onDark: boolean;
}

export function getConceptHeaderState({
  scrollY,
  headerHeight,
  darkTop,
  darkBottom,
}: ConceptHeaderStateInput): ConceptHeaderState {
  const headerMidpoint = headerHeight / 2;
  return {
    scrolled: scrollY > 40,
    onDark: darkTop <= headerMidpoint && darkBottom >= headerMidpoint,
  };
}
