import Link from "next/link";

import MediaFigure from "../MediaFigure";
import { conceptCopy, spaceImages } from "../content";

const SPACE_SIZES = [
  "(max-width: 1023px) 100vw, (max-width: 1360px) 62vw, 800px",
  "(max-width: 1023px) 100vw, (max-width: 1360px) 30vw, 384px",
  "(max-width: 1023px) 100vw, (max-width: 1360px) 62vw, 800px",
  "(max-width: 1023px) 100vw, (max-width: 1360px) 38vw, 488px",
  "(max-width: 1023px) 100vw, (max-width: 1360px) 38vw, 488px",
] as const;

export default function SpacesSection() {
  return (
    <section
      className="cx-spaces"
      id="spaces"
      aria-labelledby="cx-spaces-title"
    >
      <div className="cx-container cx-section-heading">
        <p className="cx-eyebrow">Spaces</p>
        <h2 id="cx-spaces-title" className="cx-heading">
          {conceptCopy.spacesTitle}
        </h2>
      </div>
      <div className="cx-container cx-spaces-grid">
        {spaceImages.map((image, index) => (
          <MediaFigure
            key={image.src}
            image={image}
            sizes={SPACE_SIZES[index]}
            className={`cx-space-item cx-space-item-${
              index + 1
            } cx-reveal-mask`}
          />
        ))}
      </div>
      <div className="cx-container cx-spaces-link">
        <Link className="cx-text-link" href="/visit-us" prefetch={false}>
          預約參觀展間 ›
        </Link>
      </div>
    </section>
  );
}
