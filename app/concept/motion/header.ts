import { ScrollTrigger } from "gsap/ScrollTrigger";

import { getConceptHeaderState } from "@/lib/concept/headerState";
import {
  isHeroCoveringHeader,
  type RectangleEdges,
} from "@/lib/concept/heroGeometry";

function parseInset(clipPath: string) {
  const values = clipPath
    .match(/-?\d+(?:\.\d+)?px/g)
    ?.map((value) => Number.parseFloat(value));
  if (!values?.length) {
    return [0, 0, 0, 0] as const;
  }
  if (values.length === 1) {
    return [values[0], values[0], values[0], values[0]] as const;
  }
  if (values.length === 2) {
    return [values[0], values[1], values[0], values[1]] as const;
  }
  if (values.length === 3) {
    return [values[0], values[1], values[2], values[1]] as const;
  }
  return [values[0], values[1], values[2], values[3]] as const;
}

function getVisibleHeroRect(element: HTMLElement): RectangleEdges {
  const rect = element.getBoundingClientRect();
  const [top, right, bottom, left] = parseInset(
    getComputedStyle(element).clipPath
  );
  return {
    top: rect.top + top,
    right: rect.right - right,
    bottom: rect.bottom - bottom,
    left: rect.left + left,
  };
}

function getHeroCovered(root: HTMLElement, headerHeight: number) {
  if (!root.classList.contains("cx-motion-desktop")) return false;
  const heroWindow = root.querySelector<HTMLElement>("[data-cx-hero-window]");
  if (!heroWindow) return false;
  return isHeroCoveringHeader(
    getVisibleHeroRect(heroWindow),
    document.documentElement.clientWidth,
    headerHeight
  );
}

export interface HeaderStateController {
  schedule: () => void;
  teardown: () => void;
}

export function setupHeaderState(root: HTMLElement) {
  const header = root.querySelector<HTMLElement>("[data-cx-header]");
  if (!header) {
    return { schedule: () => undefined, teardown: () => undefined };
  }
  let frame: number | null = null;
  const update = () => {
    frame = null;
    const headerHeight = header.getBoundingClientRect().height;
    const heroCovered = getHeroCovered(root, headerHeight);
    const darkSections = Array.from(
      root.querySelectorAll<HTMLElement>("[data-cx-dark]")
    ).map((section) => section.getBoundingClientRect());
    const state = getConceptHeaderState({
      scrollY: window.scrollY,
      headerHeight,
      darkSections,
      heroCovered,
    });
    header.classList.toggle("cx-scrolled", state.scrolled);
    header.classList.toggle("cx-on-dark", state.onDark);
  };
  const schedule = () => {
    if (frame === null) {
      frame = window.requestAnimationFrame(update);
    }
  };
  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule, { passive: true });
  ScrollTrigger.addEventListener("refresh", schedule);
  schedule();
  return {
    schedule,
    teardown: () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      ScrollTrigger.removeEventListener("refresh", schedule);
      if (frame !== null) {
        window.cancelAnimationFrame(frame);
        frame = null;
      }
      header.classList.remove("cx-scrolled", "cx-on-dark");
    },
  };
}
