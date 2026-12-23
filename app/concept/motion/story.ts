import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const CHAPTER_REVEAL_DURATION = 0.8;

function addChapterTransition(
  timeline: gsap.core.Timeline,
  layers: HTMLElement[],
  chapters: HTMLElement[],
  index: number,
  chapterCount: number
) {
  const at = timeline.duration();
  timeline.to(
    layers[index],
    {
      clipPath: "inset(0% 0% 0% 0%)",
      duration: CHAPTER_REVEAL_DURATION,
      ease: "expo.out",
    },
    at
  );
  timeline.to(
    chapters[index - 1],
    { opacity: 0, pointerEvents: "none", duration: 0.15, ease: "none" },
    at
  );
  timeline.to(
    chapters[index],
    { opacity: 1, pointerEvents: "auto", duration: 0.25, ease: "none" },
    at + 0.15
  );
  timeline.to(
    ".cx-story-progress > span",
    { scaleY: (index + 1) / chapterCount, duration: 0.25, ease: "expo.out" },
    at + 0.15
  );
  timeline.addLabel(`chapter-${index}`, at + CHAPTER_REVEAL_DURATION);
}

function chapterIndex(progress: number, chapterCount: number) {
  return Math.min(chapterCount - 1, Math.floor(progress * chapterCount));
}

export function setupStory() {
  const chapters = gsap.utils.toArray<HTMLElement>(".cx-story-chapter");
  const layers = gsap.utils.toArray<HTMLElement>(".cx-story-layer");
  const chapterCount = Math.min(chapters.length, layers.length);
  if (chapterCount === 0) return () => undefined;
  gsap.set(chapters, { opacity: 0, pointerEvents: "none" });
  gsap.set(chapters[0], { opacity: 1, pointerEvents: "auto" });
  gsap.set(layers.slice(1), { clipPath: "inset(0% 100% 0% 0%)" });
  const timeline = gsap.timeline({ paused: true });
  timeline.addLabel("chapter-0", 0);
  Array.from({ length: chapterCount - 1 }, (_, index) => index + 1).forEach(
    (index) =>
      addChapterTransition(timeline, layers, chapters, index, chapterCount)
  );
  let activeIndex = 0;
  let transition: gsap.core.Tween | undefined;
  ScrollTrigger.create({
    trigger: ".cx-story-desktop",
    start: "top 64px",
    end: "+=150%",
    pin: true,
    onUpdate: ({ progress }) => {
      const nextIndex = chapterIndex(progress, chapterCount);
      if (nextIndex === activeIndex) return;
      activeIndex = nextIndex;
      const labelTime = timeline.labels[`chapter-${nextIndex}`];
      transition?.kill();
      transition = timeline.tweenTo(labelTime, {
        duration: Math.max(0.01, Math.abs(labelTime - timeline.time())),
        ease: "none",
        overwrite: true,
      });
    },
  });
  return () => transition?.kill();
}
