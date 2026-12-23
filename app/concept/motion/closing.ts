import gsap from "gsap";

export function setupClosing(desktop: boolean) {
  const timeline = gsap.timeline({
    scrollTrigger: {
      trigger: "[data-cx-closing]",
      start: "top 88%",
      end: "bottom 98%",
      scrub: 0.45,
    },
  });
  timeline.fromTo(
    ".cx-closing-image img",
    { scale: 1.12 },
    { scale: 1.08, duration: 1, ease: "none" },
    0
  );
  if (!desktop) return;
  timeline.fromTo(
    ".cx-closing-slab",
    { clipPath: "inset(0% 100% 0% 0%)" },
    { clipPath: "inset(0% 0% 0% 0%)", duration: 0.7, ease: "none" },
    0.18
  );
}
