import Link from "next/link";

import FocusedImage from "../FocusedImage";
import { closingImage, conceptCopy } from "../content";

export default function ClosingSection() {
  return (
    <section
      className="cx-closing"
      aria-labelledby="cx-closing-title"
      data-cx-closing
    >
      <FocusedImage
        image={closingImage}
        className="cx-closing-image"
        sizes="(max-width: 1023px) 190vw, 100vw"
        dark
      />
      <p className="cx-closing-caption">{closingImage.caption}</p>
      <div className="cx-closing-slab">
        <span className="cx-frame-edge cx-frame-top" />
        <span className="cx-frame-edge cx-frame-right" />
        <span className="cx-frame-edge cx-frame-bottom" />
        <span className="cx-frame-edge cx-frame-left" />
        <div className="cx-closing-content">
          <h2 id="cx-closing-title" className="cx-display">
            {conceptCopy.closingTitle.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </h2>
          <div className="cx-closing-actions">
            <Link className="cx-button" href="/visit-us" prefetch={false}>
              預約參觀展間
            </Link>
            <Link prefetch={false}
              className="cx-text-link"
              href="/guarantees-and-warranties"
            >
              了解保固與保養 ›
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
