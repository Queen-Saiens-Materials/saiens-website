"use client";

import { useEffect, useRef, useState } from "react";
import { selectVideoSrc, shouldAutoplay } from "@/lib/hero-video/hero-video";

interface HeroBannerProps {
  /** Public path to the looping background video (e.g. "/videos/hero.mp4"). */
  videoSrc: string;
  /** Poster frame shown before the video loads. */
  posterSrc: string;
  mobileVideoSrc?: string;
}

/**
 * Full-bleed banner used at the very top of each homepage, before the
 * "Bless Every Home&Family" text block. Mirrors the ~875px tall hero section
 * on the original Squarespace site: a muted, looping background video
 * (downloaded from the original site's HLS stream) with a poster fallback.
 */
export default function HeroBanner({
  videoSrc,
  posterSrc,
  mobileVideoSrc,
}: HeroBannerProps): React.JSX.Element {
  const videoRef = useRef<HTMLVideoElement>(null);
  const initialSmallScreen = useRef<boolean | null>(null);
  const [activeSrc, setActiveSrc] = useState<string>();

  useEffect(() => {
    const smallScreen = window.matchMedia("(max-width: 767px)");
    initialSmallScreen.current ??= smallScreen.matches;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const connection = (navigator as Navigator & {
      connection?: { saveData?: boolean; addEventListener?: (type: string, listener: () => void) => void; removeEventListener?: (type: string, listener: () => void) => void };
    }).connection;

    const updateSource = () => {
      setActiveSrc(selectVideoSrc(
        videoSrc,
        mobileVideoSrc,
        initialSmallScreen.current === true,
        shouldAutoplay(reducedMotion.matches, connection?.saveData === true),
      ));
    };

    updateSource();
    reducedMotion.addEventListener("change", updateSource);
    connection?.addEventListener?.("change", updateSource);

    return () => {
      reducedMotion.removeEventListener("change", updateSource);
      connection?.removeEventListener?.("change", updateSource);
    };
  }, [mobileVideoSrc, videoSrc]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (activeSrc) {
      // If the browser rejects autoplay, keep showing the poster until playback is allowed.
      void video.play().catch(() => {});
    } else {
      video.pause();
      video.load();
    }
  }, [activeSrc]);

  return (
    <section className="relative h-[50vh] max-h-[875px] min-h-[320px] w-full overflow-hidden sm:h-[70vh] lg:h-[875px]">
      <video
        ref={videoRef}
        className="absolute inset-0 h-full w-full object-cover"
        src={activeSrc}
        poster={posterSrc}
        autoPlay={Boolean(activeSrc)}
        muted
        loop
        playsInline
        preload={activeSrc ? "metadata" : "none"}
      />
    </section>
  );
}
