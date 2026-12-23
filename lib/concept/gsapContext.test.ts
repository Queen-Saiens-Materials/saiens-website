import gsap from "gsap";
import { describe, expect, it, vi } from "vitest";

import { createMotionContext } from "./gsapContext";

describe("createMotionContext", () => {
  it("creates a context independent from the active outer context", () => {
    const teardown = vi.fn();
    let inner: gsap.Context | undefined;
    const outer = gsap.context(() => {
      inner = createMotionContext();
      inner.add(() => teardown);
      return () => inner?.revert();
    });

    expect(inner).toBeDefined();
    expect(inner).not.toBe(outer);
    expect(() => outer.revert()).not.toThrow();
    expect(teardown).toHaveBeenCalledTimes(1);
  });

  it("runs matchMedia teardown once when outer and manual cleanup both revert", () => {
    const teardown = vi.fn();
    const outer = gsap.context(() => {
      const media = gsap.matchMedia();
      media.add({ all: "all" }, () => teardown);
      return () => media.revert();
    });

    expect(() => outer.revert()).not.toThrow();
    expect(teardown).toHaveBeenCalledTimes(1);
  });
});
