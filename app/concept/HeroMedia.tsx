"use client";

import Image from "next/image";
import { type RefObject, useEffect, useRef, useState } from "react";

import { shouldRestartHeroVideo } from "@/lib/concept/heroVideo";

import { heroMedia } from "./content";

const VIDEO_SELECTOR = "[data-cx-hero-video]";

function canAutoPlay(video: HTMLVideoElement, reduced: MediaQueryList) {
  return !reduced.matches && video.dataset.userPaused !== "true";
}

export function HeroVideoToggle() {
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const video = document.querySelector<HTMLVideoElement>(VIDEO_SELECTOR);
    if (!video) return;
    const onPlay = () => setIsPlaying(true);
    const onPause = () => setIsPlaying(false);
    video.addEventListener("play", onPlay);
    video.addEventListener("pause", onPause);
    setIsPlaying(!video.paused);
    return () => {
      video.removeEventListener("play", onPlay);
      video.removeEventListener("pause", onPause);
    };
  }, []);

  const togglePlayback = () => {
    const video = document.querySelector<HTMLVideoElement>(VIDEO_SELECTOR);
    if (!video) return;
    if (video.paused) {
      video.dataset.userPaused = "false";
      void video.play().catch(() => setIsPlaying(false));
      return;
    }
    video.dataset.userPaused = "true";
    video.pause();
  };

  return (
    <button
      className="cx-video-toggle"
      type="button"
      aria-label={isPlaying ? "暫停首頁影片" : "播放首頁影片"}
      onClick={togglePlayback}
    >
      <span aria-hidden="true">{isPlaying ? "Ⅱ" : "▶"}</span>
    </button>
  );
}

function useHeroAutoplay(videoRef: RefObject<HTMLVideoElement | null>) {
  useEffect(() => {
    const video = videoRef.current;
    const hero = document.querySelector<HTMLElement>("[data-cx-hero]");
    if (!video || !hero) return;
    if (!document.querySelector(".cx-motion-ready")) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let heroVisible = false;
    video.classList.add("cx-hero-video-managed");
    const updateReducedMotion = (event: MediaQueryListEvent) => {
      if (event.matches) {
        video.pause();
        return;
      }
      if (heroVisible && canAutoPlay(video, reduced)) {
        void video.play().catch(() => undefined);
      }
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        heroVisible = entry?.isIntersecting ?? false;
        if (!heroVisible) {
          video.pause();
          return;
        }
        if (canAutoPlay(video, reduced)) {
          void video.play().catch(() => undefined);
        }
      },
      { threshold: 0 }
    );
    observer.observe(hero);
    reduced.addEventListener("change", updateReducedMotion);
    return () => {
      observer.disconnect();
      reduced.removeEventListener("change", updateReducedMotion);
      video.classList.remove("cx-hero-video-managed");
    };
  }, []);
}

function HeroVideo({
  videoRef,
}: {
  videoRef: RefObject<HTMLVideoElement | null>;
}) {
  return (
    <video
      ref={videoRef}
      className="cx-hero-video"
      data-cx-hero-video
      muted
      playsInline
      loop
      aria-hidden="true"
      preload="metadata"
      onPlaying={(event) => {
        event.currentTarget.classList.add("cx-hero-video-playing");
      }}
      onTimeUpdate={(event) => {
        if (shouldRestartHeroVideo(event.currentTarget.currentTime)) {
          event.currentTarget.currentTime = 0;
        }
      }}
    >
      {heroMedia.videoSrc ? (
        <source src={heroMedia.videoSrc} type="video/mp4" />
      ) : null}
    </video>
  );
}

export default function HeroMedia() {
  const videoRef = useRef<HTMLVideoElement>(null);
  useHeroAutoplay(videoRef);

  return (
    <div className="cx-hero-media-inner">
      <Image
        className="cx-hero-poster"
        src={heroMedia.posterSrc}
        alt="灰綠色調的層疊山形與石板"
        fill
        sizes="(max-width: 1023px) 223vw, 100vw"
        preload
      />
      <HeroVideo videoRef={videoRef} />
      <noscript>
        <video
          className="cx-hero-video cx-hero-video-noscript"
          controls
          muted
          playsInline
          loop
          preload="metadata"
          poster={heroMedia.posterSrc}
        >
          {heroMedia.videoSrc ? (
            <source src={heroMedia.videoSrc} type="video/mp4" />
          ) : null}
        </video>
      </noscript>
    </div>
  );
}
