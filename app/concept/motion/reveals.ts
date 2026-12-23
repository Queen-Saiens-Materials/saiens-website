import gsap from "gsap";

export function setupMaskReveals(selector: string, parallax = true) {
  gsap.utils
    .toArray<HTMLElement>(selector)
    .forEach((figure, index) => {
      const motionLayer = figure.querySelector(".cx-image-motion-layer");
      gsap.fromTo(
        figure,
        {
          clipPath: index % 2 ? "inset(0% 100% 0% 0%)" : "inset(100% 0% 0% 0%)",
        },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 0.85,
          ease: "expo.out",
          scrollTrigger: { trigger: figure, start: "top 88%", once: true },
        }
      );
      if (!motionLayer || !parallax) return;
      gsap.fromTo(
        motionLayer,
        { scale: 1.08, yPercent: 3 },
        {
          scale: 1.08,
          yPercent: -3,
          duration: 1.2,
          ease: "none",
          scrollTrigger: {
            trigger: figure,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.5,
          },
        }
      );
    });
}

export function setupSimpleReveals(selector: string) {
  gsap.utils.toArray<HTMLElement>(selector).forEach((element) => {
    gsap.fromTo(
      element,
      { autoAlpha: 0, y: 24 },
      {
        autoAlpha: 1,
        y: 0,
        duration: 0.8,
        ease: "expo.out",
        scrollTrigger: { trigger: element, start: "top 88%", once: true },
      }
    );
  });
}
