import gsap from "gsap";

function addChapterTransition(
  timeline: gsap.core.Timeline,
  layers: HTMLElement[],
  chapters: HTMLElement[],
  index: number
) {
  const at = index - 0.62;
  timeline.to(
    layers[index],
    { clipPath: "inset(0% 0% 0% 0%)", duration: 0.62, ease: "none" },
    at
  );
  timeline.to(
    layers[index].querySelector("img"),
    {
      scale: 1.08,
      yPercent: index === 1 ? -3 : 3,
      duration: 0.72,
      ease: "none",
    },
    at
  );
  timeline.to(
    chapters[index - 1],
    { opacity: 0, pointerEvents: "none", duration: 0.15 },
    at + 0.18
  );
  timeline.to(
    chapters[index],
    { opacity: 1, pointerEvents: "auto", duration: 0.25 },
    at + 0.33
  );
  timeline.to(
    ".cx-story-progress > span",
    { scaleY: index / 2, duration: 0.5, ease: "none" },
    at + 0.08
  );
}

export function setupStory() {
  const chapters = gsap.utils.toArray<HTMLElement>(".cx-story-chapter");
  const layers = gsap.utils.toArray<HTMLElement>(".cx-story-layer");
  gsap.set(chapters, { opacity: 0, pointerEvents: "none" });
  gsap.set(chapters[0], { opacity: 1, pointerEvents: "auto" });
  gsap.set(layers.slice(1), { clipPath: "inset(0% 100% 0% 0%)" });
  gsap.set(
    layers.slice(1).map((layer) => layer.querySelector("img")),
    { scale: 1.16, yPercent: 0 }
  );
  const timeline = gsap.timeline({
    scrollTrigger: {
      trigger: ".cx-story-desktop",
      start: "top 64px",
      end: "+=210%",
      pin: true,
      scrub: 0.5,
    },
  });
  [1, 2].forEach((index) =>
    addChapterTransition(timeline, layers, chapters, index)
  );
}
