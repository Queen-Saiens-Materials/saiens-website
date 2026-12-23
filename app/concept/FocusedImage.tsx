import Image from "next/image";
import type { ReactNode } from "react";

import {
  defaultImageCrop,
  type ConceptImage,
  type ResponsiveImageCrop,
} from "./content";
import { cropStyle } from "./cropStyle";

interface FocusedImageProps {
  image: ConceptImage;
  sizes: string;
  className?: string;
  crop?: ResponsiveImageCrop;
  decorative?: boolean;
  dark?: boolean;
  children?: ReactNode;
}

export default function FocusedImage({
  image,
  sizes,
  className = "",
  crop = image.crop ?? defaultImageCrop,
  decorative = false,
  dark = false,
  children,
}: FocusedImageProps) {
  return (
    <div
      className={`cx-focused-image ${className}`.trim()}
      style={cropStyle(crop)}
      data-cx-dark={dark || undefined}
    >
      <div className="cx-image-motion-layer">
        <Image
          src={image.src}
          alt={decorative ? "" : image.alt}
          fill
          sizes={sizes}
        />
      </div>
      {children}
    </div>
  );
}
