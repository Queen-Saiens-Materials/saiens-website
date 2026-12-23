import gsap from "gsap";

import { getHeroInitialInsets } from "@/lib/concept/heroGeometry";

const CONTROL_INSET = 16;
const CONTROL_SIZE = 48;

function getGeometry(root: HTMLElement) {
  const header = root.querySelector<HTMLElement>("[data-cx-header]");
  const headerHeight = header?.getBoundingClientRect().height ?? 64;
  return getHeroInitialInsets(
    document.documentElement.clientWidth,
    window.innerHeight,
    headerHeight
  );
}

function insetText(root: HTMLElement) {
  const { top, right, bottom, left } = getGeometry(root);
  return `inset(${top}px ${right}px ${bottom}px ${left}px)`;
}

function setFrameGeometry(root: HTMLElement) {
  const frame = root.querySelector<HTMLElement>(".cx-hero-frame");
  if (!frame) return;
  const { top, right, bottom, left } = getGeometry(root);
  gsap.set(frame, {
    top,
    left,
    width: document.documentElement.clientWidth - left - right,
    height: window.innerHeight - top - bottom,
  });
}

function controlPosition(root: HTMLElement, expanded: boolean) {
  const geometry = expanded ? { right: 0, bottom: 0 } : getGeometry(root);
  return {
    x:
      document.documentElement.clientWidth -
      geometry.right -
      CONTROL_INSET -
      CONTROL_SIZE,
    y: window.innerHeight - geometry.bottom - CONTROL_INSET - CONTROL_SIZE,
  };
}

function animateTitleLines(timeline: gsap.core.Timeline) {
  [1, 2].forEach((line, index) => {
    const targets = `.cx-title-mask:nth-child(${line}) > span`;
    timeline.fromTo(
      targets,
      { yPercent: 110, y: 0 },
      { yPercent: 0, y: 0, duration: 0.9 },
      0.18 + index * 0.09
    );
  });
}

function animateSmallCopy(timeline: gsap.core.Timeline) {
  [".cx-hero-copy .cx-eyebrow", ".cx-hero-english", ".cx-hero-body"].forEach(
    (target, index) => {
      timeline.fromTo(
        target,
        { autoAlpha: 0, y: 12 },
        { autoAlpha: 1, y: 0, duration: 0.46 },
        0.62 + index * 0.04
      );
    }
  );
  timeline.fromTo(
    ".cx-scroll-cue",
    { autoAlpha: 0, y: 12 },
    { autoAlpha: 1, y: 0, duration: 0.46 },
    0.74
  );
}

export function animateHeroEntrance() {
  const timeline = gsap.timeline({ defaults: { ease: "expo.out" } });
  timeline.fromTo(
    ".cx-hero-contours path",
    { strokeDasharray: 1, strokeDashoffset: 1 },
    { strokeDasharray: 1, strokeDashoffset: 0, duration: 1.1, stagger: 0.045 }
  );
  animateTitleLines(timeline);
  timeline.fromTo(
    ".cx-hero-frame .cx-frame-top, .cx-hero-frame .cx-frame-bottom",
    { scaleX: 0, scaleY: 1 },
    { scaleX: 1, scaleY: 1, duration: 0.82, stagger: 0.04 },
    0.28
  );
  timeline.fromTo(
    ".cx-hero-frame .cx-frame-left, .cx-hero-frame .cx-frame-right",
    { scaleX: 1, scaleY: 0 },
    { scaleX: 1, scaleY: 1, duration: 0.82, stagger: 0.04 },
    0.28
  );
  timeline.fromTo(
    ".cx-hero-reveal",
    { clipPath: "inset(0% 100% 0% 0%)" },
    { clipPath: "inset(0% 0% 0% 0%)", duration: 0.85 },
    0.28
  );
  timeline.fromTo(
    ".cx-hero-media-inner",
    { scale: 1.08 },
    { scale: 1, duration: 0.85 },
    0.28
  );
  animateSmallCopy(timeline);
}

function addHeroExpansion(
  timeline: gsap.core.Timeline,
  root: HTMLElement,
  targets: HTMLElement[]
) {
  targets.forEach((target) => {
    timeline.fromTo(
      target,
      { clipPath: () => insetText(root) },
      {
        clipPath: "inset(0px 0px 0px 0px)",
        duration: 0.78,
        ease: "none",
        immediateRender: true,
      },
      0
    );
  });
  timeline.fromTo(
    ".cx-video-toggle",
    {
      x: () => controlPosition(root, false).x,
      y: () => controlPosition(root, false).y,
    },
    {
      x: () => controlPosition(root, true).x,
      y: () => controlPosition(root, true).y,
      duration: 0.78,
      ease: "none",
    },
    0
  );
  timeline.to(
    ".cx-hero-frame",
    { autoAlpha: 0, duration: 0.18, ease: "none" },
    0.08
  );
  timeline.to(
    ".cx-scroll-cue",
    { opacity: 0, duration: 0.15, ease: "none" },
    0
  );
  timeline.to({}, { duration: 0.22 });
}

export function setupHeroPin(root: HTMLElement, scheduleHeader: () => void) {
  const windowElement = root.querySelector<HTMLElement>(
    "[data-cx-hero-window]"
  );
  const contourClip = root.querySelector<HTMLElement>(
    "[data-cx-hero-contour-clip]"
  );
  if (!windowElement || !contourClip) return;
  setFrameGeometry(root);
  const timeline = gsap.timeline({
    onUpdate: scheduleHeader,
    scrollTrigger: {
      trigger: "[data-cx-hero]",
      start: "top top",
      end: "+=90%",
      pin: true,
      scrub: 0.45,
      invalidateOnRefresh: true,
      onRefreshInit: () => setFrameGeometry(root),
      onRefresh: scheduleHeader,
      onScrubComplete: scheduleHeader,
    },
  });
  addHeroExpansion(timeline, root, [windowElement, contourClip]);
}
