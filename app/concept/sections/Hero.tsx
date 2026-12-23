import ContourMap from "../ContourMap";
import HeroMedia, { HeroVideoToggle } from "../HeroMedia";
import { conceptCopy, heroMedia } from "../content";

function HeroCopy({ light = false }: { light?: boolean }) {
  return (
    <div
      className={`cx-hero-copy${light ? " cx-hero-copy-light" : ""}`}
      aria-hidden={light || undefined}
    >
      <p className="cx-eyebrow cx-hero-small">{conceptCopy.heroEyebrow}</p>
      {light ? (
        <div className="cx-display cx-hero-title-copy">
          {conceptCopy.heroTitle.map((line) => (
            <span className="cx-title-mask" key={line}>
              <span>{line}</span>
            </span>
          ))}
        </div>
      ) : (
        <h1 id="cx-hero-title" className="cx-display">
          {conceptCopy.heroTitle.map((line) => (
            <span className="cx-title-mask" key={line}>
              <span>{line}</span>
            </span>
          ))}
        </h1>
      )}
      <p className="cx-hero-english cx-hero-small">{conceptCopy.heroEnglish}</p>
      <p className="cx-hero-body cx-hero-small">{conceptCopy.heroBody}</p>
    </div>
  );
}

export default function HeroSection() {
  return (
    <section className="cx-hero" aria-labelledby="cx-hero-title" data-cx-hero>
      <div className="cx-hero-base">
        <div className="cx-container">
          <HeroCopy />
        </div>
      </div>
      <div className="cx-hero-window" data-cx-hero-window>
        <div className="cx-hero-reveal">
          <HeroMedia />
          <div className="cx-hero-shade" />
          <div className="cx-container cx-hero-copy-overlay">
            <HeroCopy light />
          </div>
        </div>
        <div className="cx-hero-contour-clip" aria-hidden="true">
          <ContourMap className="cx-hero-contours cx-hero-contours-light" />
        </div>
      </div>
      <div className="cx-hero-contour-layer" aria-hidden="true">
        <ContourMap className="cx-hero-contours" />
      </div>
      <div className="cx-hero-frame" aria-hidden="true">
        <span className="cx-frame-edge cx-frame-top" />
        <span className="cx-frame-edge cx-frame-right" />
        <span className="cx-frame-edge cx-frame-bottom" />
        <span className="cx-frame-edge cx-frame-left" />
      </div>
      {heroMedia.videoSrc ? <HeroVideoToggle /> : null}
      <div className="cx-scroll-cue cx-hero-small" aria-hidden="true">
        <span>Scroll</span>
        <i />
      </div>
    </section>
  );
}
