"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { getConceptHeaderState } from "@/lib/concept/headerState";

gsap.registerPlugin(ScrollTrigger);

function animateHero() {
  const timeline = gsap.timeline({ defaults: { ease: "expo.out" } });
  timeline
    .fromTo(".cx-hero-contours path", { strokeDasharray: 1, strokeDashoffset: 1 }, {
      strokeDashoffset: 0,
      duration: 1.15,
      stagger: 0.06,
    })
    .fromTo(".cx-title-mask > span", { y: 0, yPercent: 110 }, {
      y: 0,
      yPercent: 0,
      duration: 0.9,
      stagger: 0.09,
    }, 0.18)
    .fromTo(".cx-hero-slab span", { scaleX: 0, scaleY: 0 }, {
      scaleX: 1,
      scaleY: 1,
      duration: 0.85,
      stagger: 0.04,
    }, 0.28)
    .fromTo(".cx-hero-small", { autoAlpha: 0, y: 12 }, {
      autoAlpha: 1,
      y: 0,
      duration: 0.48,
      stagger: 0.04,
    }, 0.62);
}

function setupHeaderState() {
  const header = document.querySelector<HTMLElement>("[data-cx-header]");
  const darkSection = document.querySelector<HTMLElement>("[data-cx-dark]");
  if (!header || !darkSection) return () => undefined;

  let frame: number | null = null;
  const update = () => {
    frame = null;
    const darkBounds = darkSection.getBoundingClientRect();
    const state = getConceptHeaderState({
      scrollY: window.scrollY,
      headerHeight: header.getBoundingClientRect().height,
      darkTop: darkBounds.top,
      darkBottom: darkBounds.bottom,
    });
    header.classList.toggle("cx-scrolled", state.scrolled);
    header.classList.toggle("cx-on-dark", state.onDark);
  };
  const schedule = () => {
    if (frame === null) frame = window.requestAnimationFrame(update);
  };

  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule, { passive: true });
  ScrollTrigger.addEventListener("refresh", schedule);
  schedule();

  return () => {
    window.removeEventListener("scroll", schedule);
    window.removeEventListener("resize", schedule);
    ScrollTrigger.removeEventListener("refresh", schedule);
    if (frame !== null) window.cancelAnimationFrame(frame);
  };
}

function setupMission() {
  const parts = gsap.utils.toArray<HTMLElement>(".cx-mission-part");
  gsap.set(parts, { opacity: 0.32 });
  const timeline = gsap.timeline({
    scrollTrigger: {
      trigger: "[data-cx-mission]",
      start: "top top",
      end: "+=100%",
      pin: ".cx-mission-inner",
      scrub: 0.45,
    },
  });
  parts.forEach((part, index) => timeline.to(part, { opacity: 1, duration: 1, ease: "none" }, index));
  timeline.to({ value: 0 }, { value: 1, duration: 0.6 });
}

function setupStory() {
  const chapters = gsap.utils.toArray<HTMLElement>(".cx-story-chapter");
  const layers = gsap.utils.toArray<HTMLElement>(".cx-story-layer");
  gsap.set(chapters, { autoAlpha: 0.34, x: 0 });
  gsap.set(chapters[0], { autoAlpha: 1 });
  gsap.set(layers.slice(1), { clipPath: "inset(0 100% 0 0)" });

  const timeline = gsap.timeline({
    scrollTrigger: {
      trigger: ".cx-story-desktop",
      start: "top 10%",
      end: "+=200%",
      pin: true,
      scrub: 0.55,
    },
  });

  timeline
    .to(".cx-story-progress > span", { scaleY: 0.5, duration: 0.7, ease: "none" }, 0.05)
    .to(chapters[0], { autoAlpha: 0.34, duration: 0.2 }, 0.58)
    .to(chapters[1], { autoAlpha: 1, duration: 0.2 }, 0.58)
    .to(layers[1], { clipPath: "inset(0 0% 0 0)", duration: 0.62, ease: "none" }, 0.42)
    .to(".cx-story-progress > span", { scaleY: 1, duration: 0.7, ease: "none" }, 1.08)
    .to(chapters[1], { autoAlpha: 0.34, duration: 0.2 }, 1.58)
    .to(chapters[2], { autoAlpha: 1, duration: 0.2 }, 1.58)
    .to(layers[2], { clipPath: "inset(0 0% 0 0)", duration: 0.62, ease: "none" }, 1.42);
}

function setupMobileReveals() {
  gsap.utils.toArray<HTMLElement>(".cx-reveal").forEach((element) => {
    gsap.fromTo(element, { autoAlpha: 0, y: 24 }, {
      autoAlpha: 1,
      y: 0,
      duration: 0.8,
      ease: "expo.out",
      scrollTrigger: { trigger: element, start: "top 86%", once: true },
    });
  });
}

function setupProofContours() {
  const paths = gsap.utils.toArray<SVGPathElement>(".cx-proof-contours path");
  const flow = gsap.to(paths, {
    strokeDashoffset: -1,
    duration: 24,
    repeat: -1,
    ease: "none",
    paused: true,
  });
  ScrollTrigger.create({
    trigger: "[data-cx-dark]",
    start: "top bottom",
    end: "bottom top",
    onEnter: () => flow.play(),
    onEnterBack: () => flow.play(),
    onLeave: () => flow.pause(),
    onLeaveBack: () => flow.pause(),
  });
}

function setupClosing(mobile: boolean) {
  const contourPaths = gsap.utils.toArray<SVGPathElement>(".cx-closing-contours path");
  gsap.set(".cx-closing-slab rect", { strokeDasharray: 1, strokeDashoffset: 1 });
  if (mobile) gsap.set(contourPaths, { strokeDasharray: 1, strokeDashoffset: 1 });

  const timeline = gsap.timeline({
    scrollTrigger: {
      trigger: "[data-cx-closing]",
      start: mobile ? "top 92%" : "top 76%",
      end: () => ScrollTrigger.maxScroll(window),
      scrub: true,
    },
  }).to(".cx-closing-slab rect", { strokeDashoffset: 0, duration: 1, ease: "none" }, 0);

  if (mobile) {
    timeline.to(contourPaths, {
      strokeDashoffset: 0,
      duration: 0.72,
      stagger: { each: 0.025, from: "end" },
      ease: "none",
    }, 0.08);
    return;
  }
  timeline.to(".cx-closing-contours", {
    scale: 0.44,
    autoAlpha: 0.08,
    duration: 1,
    ease: "none",
  }, 0);
}

function showAllContent() {
  gsap.set([
    ".cx-hero-contours path",
    ".cx-title-mask > span",
    ".cx-hero-slab span",
    ".cx-hero-small",
    ".cx-reveal",
    ".cx-closing-slab rect",
    ".cx-closing-contours path",
    ".cx-mission-part",
  ], { clearProps: "all" });
}

function setupMotion(conditions: { reduce: boolean; desktop: boolean; mobile: boolean }) {
  if (conditions.reduce) {
    showAllContent();
    return;
  }

  animateHero();
  if (conditions.desktop) {
    setupMission();
    setupStory();
  }
  if (conditions.mobile) setupMobileReveals();
  setupProofContours();
  setupClosing(conditions.mobile);
  ScrollTrigger.refresh();
}

export default function ConceptMotion() {
  useGSAP(() => {
    const root = document.querySelector<HTMLElement>(".cx");
    const media = gsap.matchMedia();
    const teardownHeader = setupHeaderState();

    media.add({
      reduce: "(prefers-reduced-motion: reduce)",
      desktop: "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
      mobile: "(max-width: 1023px) and (prefers-reduced-motion: no-preference)",
    }, (context) => {
      const conditions = context.conditions as { reduce: boolean; desktop: boolean; mobile: boolean };
      setupMotion(conditions);
    });
    root?.classList.add("cx-motion-ready");

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh, { once: true });
    void document.fonts.ready.then(refresh);

    return () => {
      window.removeEventListener("load", refresh);
      teardownHeader();
      root?.classList.remove("cx-motion-ready");
      media.revert();
    };
  }, []);

  return null;
}
