import { generateContours } from "@/lib/concept/contours";

interface ContourMapProps {
  className?: string;
  compact?: boolean;
}

export default function ContourMap({
  className = "",
  compact = false,
}: ContourMapProps) {
  const width = compact ? 560 : 900;
  const height = compact ? 320 : 680;
  const paths = generateContours({
    seed: compact ? 160 : 2019,
    rings: compact ? 6 : 9,
    center: { x: width * 0.53, y: height * 0.5 },
    radius: { min: compact ? 28 : 54, max: compact ? 142 : 310 },
    roughness: compact ? 0.1 : 0.14,
    points: compact ? 18 : 24,
    viewBox: { width, height },
  });

  return (
    <svg
      className={`cx-contours ${className}`}
      viewBox={`0 0 ${width} ${height}`}
      fill="none"
      aria-hidden="true"
      preserveAspectRatio="xMidYMid meet"
    >
      {paths.map((path, index) => (
        <path
          key={`${compact ? "compact" : "wide"}-${index}`}
          d={path}
          pathLength="1"
        />
      ))}
    </svg>
  );
}
