import Image from "next/image";

import ContourMap from "../ContourMap";
import { conceptCopy, storyChapters } from "../content";

type Chapter = (typeof storyChapters)[number];

function StoryImage({
  chapter,
  compact = false,
}: {
  chapter: Chapter;
  compact?: boolean;
}) {
  const image = chapter.image;
  return (
    <div
      className={`cx-story-image${compact ? " cx-story-image-compact" : ""}`}
    >
      <Image
        src={image.src}
        alt={image.alt}
        fill
        sizes={
          compact
            ? "(max-width: 1023px) 100vw, 55vw"
            : "(max-width: 1440px) 56vw, (max-width: 1920px) 52vw, 1312px"
        }
        style={{ objectPosition: image.position }}
      />
      {chapter.number === "01" ? (
        <ContourMap className="cx-story-image-contours" compact />
      ) : null}
    </div>
  );
}

function ChapterCopy({ chapter }: { chapter: Chapter }) {
  return (
    <div className="cx-story-chapter-copy">
      <span className="cx-story-number">{chapter.number}</span>
      <div>
        <h3>
          <span>{chapter.chapter}</span>
          {chapter.titleZh}
        </h3>
        <p className="cx-story-en">{chapter.titleEn}</p>
        <p>{chapter.bodyZh}</p>
      </div>
    </div>
  );
}

export default function StorySection() {
  return (
    <section
      className="cx-story"
      aria-labelledby="cx-story-title"
    >
      <div className="cx-container cx-section-heading">
        <p className="cx-eyebrow">One Stop Service</p>
        <h2 id="cx-story-title" className="cx-heading">
          {conceptCopy.storyTitle}
        </h2>
      </div>
      <div className="cx-container cx-story-fallback">
        {storyChapters.map((chapter) => (
          <article className="cx-story-card cx-reveal" key={chapter.number}>
            <StoryImage chapter={chapter} compact />
            <ChapterCopy chapter={chapter} />
          </article>
        ))}
      </div>
      <div className="cx-story-desktop">
        <div className="cx-story-copy">
          <div className="cx-story-progress" aria-hidden="true">
            <span />
          </div>
          {storyChapters.map((chapter) => (
            <article className="cx-story-chapter" key={chapter.number}>
              <ChapterCopy chapter={chapter} />
            </article>
          ))}
        </div>
        <div className="cx-story-stage">
          {storyChapters.map((chapter, index) => (
            <div
              className={`cx-story-layer cx-story-layer-${index}`}
              key={chapter.number}
            >
              <StoryImage chapter={chapter} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
