import type { ConceptImage } from "./content";
import FocusedImage from "./FocusedImage";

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
      <FocusedImage image={image} sizes={sizes} />
      {image.caption ? <figcaption>{image.caption}</figcaption> : null}
    </figure>
  );
}
