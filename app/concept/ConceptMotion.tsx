"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { setupClosing } from "./motion/closing";
import { setupHeaderState } from "./motion/header";
import { animateHeroEntrance, setupHeroPin } from "./motion/hero";
import { setupMission, setupMissionMobile } from "./motion/mission";
import { setupProofContours } from "./motion/proof";
import { setupMaskReveals, setupSimpleReveals } from "./motion/reveals";
import { setupStory } from "./motion/story";

gsap.registerPlugin(ScrollTrigger);

const MOTION_CLASSES = [
  "cx-motion-ready",
  "cx-motion-desktop",
  "cx-motion-mobile",
] as const;

function resetMotionState(root: HTMLElement) {
  root.classList.remove(...MOTION_CLASSES);
}

function restoreStaticVideo(root: HTMLElement) {
  const video = root.querySelector<HTMLVideoElement>("[data-cx-hero-video]");
  if (!video) return;
  video.controls = true;
  video.removeAttribute("aria-hidden");
  video.classList.remove("cx-hero-video-managed");
}

function addDesktopMotion(root: HTMLElement, scheduleHeader: () => void) {
  root.classList.add("cx-motion-desktop");
  setupHeroPin(root, scheduleHeader);
  setupMission();
  setupStory();
  setupMaskReveals(".cx-spaces .cx-reveal-mask");
  setupProofContours();
  setupMaskReveals(".cx-news .cx-reveal-mask", false);
  setupClosing(true);
  return () => root.classList.remove("cx-motion-desktop");
}

function addMobileMotion(root: HTMLElement) {
  root.classList.add("cx-motion-mobile");
  setupMissionMobile();
  setupSimpleReveals(".cx-story .cx-reveal");
  setupMaskReveals(".cx-spaces .cx-reveal-mask");
  setupProofContours();
  setupMaskReveals(".cx-news .cx-reveal-mask", false);
  setupClosing(false);
  return () => root.classList.remove("cx-motion-mobile");
}

function fallbackToStatic(
  root: HTMLElement,
  motionContext: gsap.Context,
  media: gsap.MatchMedia,
  error: unknown
) {
  motionContext.revert();
  media.revert();
  resetMotionState(root);
  restoreStaticVideo(root);
  root.dataset.cxMotionFailed = "true";
  console.error(
    "Concept motion initialization failed; using static layout.",
    error
  );
}

function registerBreakpoints(
  root: HTMLElement,
  motionContext: gsap.Context,
  media: gsap.MatchMedia,
  scheduleHeader: () => void
) {
  let failed = false;
  const fail = (error: unknown) => {
    if (failed) return;
    failed = true;
    window.queueMicrotask(() =>
      fallbackToStatic(root, motionContext, media, error)
    );
  };
  media.add(
    "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
    () => {
      try {
        return addDesktopMotion(root, scheduleHeader);
      } catch (error) {
        fail(error);
      }
    }
  );
  media.add(
    "(max-width: 1023px) and (prefers-reduced-motion: no-preference)",
    () => {
      try {
        return addMobileMotion(root);
      } catch (error) {
        fail(error);
      }
    }
  );
}

function initializeMotion(
  root: HTMLElement,
  motionContext: gsap.Context,
  media: gsap.MatchMedia,
  scheduleHeader: () => void
) {
  let active = true;
  const refresh = () => ScrollTrigger.refresh();
  root.classList.add("cx-motion-ready");
  motionContext.add(() => {
    registerBreakpoints(root, motionContext, media, scheduleHeader);
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      animateHeroEntrance();
    }
  });
  window.addEventListener("load", refresh, { once: true });
  void document.fonts.ready.then(() => {
    if (active) refresh();
  });
  refresh();
  return () => {
    active = false;
    window.removeEventListener("load", refresh);
  };
}

export default function ConceptMotion() {
  useGSAP(() => {
    const root = document.querySelector<HTMLElement>(".cx");
    if (!root) return;
    const motionContext = gsap.context(undefined, root);
    const media = gsap.matchMedia();
    const headerController = setupHeaderState(root);
    let teardown: () => void = () => undefined;

    try {
      delete root.dataset.cxMotionFailed;
      teardown = initializeMotion(
        root,
        motionContext,
        media,
        headerController.schedule
      );
    } catch (error) {
      teardown();
      fallbackToStatic(root, motionContext, media, error);
    }

    return () => {
      teardown();
      headerController.teardown();
      media.revert();
      motionContext.revert();
      resetMotionState(root);
      delete root.dataset.cxMotionFailed;
    };
  }, []);

  return null;
}
