import MediaFigure from "../MediaFigure";
import { conceptCopy, missionImage } from "../content";

export default function MissionSection() {
  return (
    <section className="cx-mission" aria-label="Our Mission" data-cx-mission>
      <div className="cx-container cx-mission-inner">
        <MediaFigure
          image={missionImage}
          sizes="(max-width: 1023px) 100vw, (max-width: 1440px) 38vw, 640px"
          className="cx-mission-visual"
        />
        <div className="cx-mission-copy">
          <p className="cx-eyebrow">Our Mission</p>
          <p className="cx-mission-sentence">
            <span className="cx-visually-hidden">{conceptCopy.mission}</span>
            <span aria-hidden="true">
              {conceptCopy.missionParts.map((part) => (
                <span className="cx-mission-part" key={part}>
                  {part}
                </span>
              ))}
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}
