import gsap from "gsap";

export function setupClosing(desktop: boolean) {
  if (!desktop) return;
  gsap.fromTo(
    ".cx-closing-slab",
    { clipPath: "inset(0% 100% 0% 0%)" },
    {
      clipPath: "inset(0% 0% 0% 0%)",
      ease: "none",
      scrollTrigger: {
        trigger: "[data-cx-closing]",
        start: "top 88%",
        end: "bottom 98%",
        scrub: 0.45,
      },
    }
  );
}
