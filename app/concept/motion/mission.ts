import gsap from "gsap";

export function setupMission() {
  const parts = gsap.utils.toArray<HTMLElement>(".cx-mission-part");
  gsap.set(parts, { opacity: 0.3 });
  gsap.fromTo(
    ".cx-mission-visual",
    { clipPath: "inset(100% 0% 0% 0%)" },
    {
      clipPath: "inset(0% 0% 0% 0%)",
      duration: 0.85,
      ease: "expo.out",
      scrollTrigger: {
        trigger: "[data-cx-mission]",
        start: "top 75%",
        once: true,
      },
    }
  );
  const timeline = gsap.timeline({
    scrollTrigger: {
      trigger: ".cx-mission-inner",
      start: "top 64px",
      end: "+=105%",
      pin: ".cx-mission-inner",
      scrub: 0.45,
    },
  });
  timeline.fromTo(
    ".cx-mission-visual img",
    { scale: 1.16, yPercent: 4 },
    { scale: 1.08, yPercent: -4, duration: 2.2, ease: "none" },
    0
  );
  parts.forEach((part, index) => {
    timeline.to(
      part,
      { opacity: 1, duration: 0.36, ease: "none" },
      0.2 + index * 0.28
    );
  });
}

export function setupMissionMobile() {
  gsap.fromTo(
    ".cx-mission-visual",
    { clipPath: "inset(100% 0% 0% 0%)" },
    {
      clipPath: "inset(0% 0% 0% 0%)",
      duration: 0.85,
      ease: "expo.out",
      scrollTrigger: {
        trigger: ".cx-mission-visual",
        start: "top 88%",
        once: true,
      },
    }
  );
  gsap.fromTo(
    ".cx-mission-visual img",
    { scale: 1.12 },
    {
      scale: 1.08,
      duration: 0.85,
      ease: "expo.out",
      scrollTrigger: {
        trigger: ".cx-mission-visual",
        start: "top 88%",
        once: true,
      },
    }
  );
}
