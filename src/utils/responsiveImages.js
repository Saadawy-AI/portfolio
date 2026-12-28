const PROJECT_WIDTHS = [400, 640, 960, 1280];

export function getResponsiveImageSrcSet(src) {
  if (typeof src !== "string" || !src.endsWith(".webp")) return undefined;

  const base = src.slice(0, -5);
  return PROJECT_WIDTHS
    .map((width) => `${base}-${width}.webp ${width}w`)
    .join(", ");
}

const IMAGE_DIMENSIONS = {
  "/images/projects/egypt-air-quality.webp": { width: 1440, height: 1092 },
  "/images/projects/fhvhv-distributed-cluster.webp": { width: 1280, height: 853 },
  "/images/projects/ikea-analytics.webp": { width: 1440, height: 696 },
  "/images/projects/road-collisions-feature-distribution.webp": { width: 1440, height: 794 },
  "/images/projects/smart-city-streaming-architecture.svg": { width: 1800, height: 620 },
};

export function getImageDimensions(src) {
  return IMAGE_DIMENSIONS[src] || { width: 1280, height: 720 };
}
