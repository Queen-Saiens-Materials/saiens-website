import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function setupProofContours() {
  const flow = gsap.to(".cx-proof-contours path", {
    strokeDasharray: "0.07 0.04",
    strokeDashoffset: -0.22,
    duration: 24,
    repeat: -1,
    ease: "none",
    paused: true,
  });
  ScrollTrigger.create({
    trigger: ".cx-proof",
    start: "top bottom",
    end: "bottom top",
    onEnter: () => flow.play(),
    onEnterBack: () => flow.play(),
    onLeave: () => flow.pause(),
    onLeaveBack: () => flow.pause(),
  });
}
