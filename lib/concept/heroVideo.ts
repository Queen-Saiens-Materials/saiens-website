const HERO_LOOP_END_SECONDS = 27.5;

export function shouldRestartHeroVideo(
  currentTime: number,
  loopEnd = HERO_LOOP_END_SECONDS
): boolean {
  if (!Number.isFinite(currentTime) || !Number.isFinite(loopEnd)) {
    throw new Error("Video time must be finite");
  }
  return currentTime >= loopEnd;
}
