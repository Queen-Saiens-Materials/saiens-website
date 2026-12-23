import gsap from "gsap";

export function createMotionContext(scope?: Element | string | object) {
  return gsap.context(() => undefined, scope);
}
