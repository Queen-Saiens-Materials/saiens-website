import Image from "next/image";

import type { ConceptImage } from "./content";

interface MediaFigureProps {
  image: ConceptImage;
  sizes: string;
  className?: string;
}

export default function MediaFigure({
  image,
  sizes,
  className = "",
}: MediaFigureProps) {
  return (
    <figure className={`cx-media-figure ${className}`}>
      <div className="cx-media-box">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes={sizes}
          style={{ objectPosition: image.position }}
        />
      </div>
      {image.caption ? <figcaption>{image.caption}</figcaption> : null}
    </figure>
  );
}
