from pathlib import Path
from PIL import Image

PROJECT_IMAGES = Path("public/images/projects")
SOCIAL_IMAGES = Path("public/images/social")
PROJECTS = (
    ("egypt-air-quality-intelligence-platform", "egypt-air-quality"),
    ("distributed-kubernetes-cluster-for-nyc-fhvhv-trip-duration-prediction", "fhvhv-distributed-cluster"),
    ("ikea-shopping-analytics-platform", "ikea-analytics"),
    ("smart-city-real-time-pipeline", "smart-city-streaming"),
    ("road-collisions-prediction", "road-collisions"),
)

SOCIAL_IMAGES.mkdir(parents=True, exist_ok=True)

for slug, source_name in PROJECTS:
    source = PROJECT_IMAGES / f"{source_name}.webp"
    image = Image.open(source).convert("RGB")
    image.thumbnail((1120, 570), Image.Resampling.LANCZOS)

    # Keep the full screenshot on a consistent 1200 x 630 social card.
    canvas = Image.new("RGB", (1200, 630), (14, 20, 32))
    canvas.paste(
        image,
        ((1200 - image.width) // 2, (630 - image.height) // 2),
    )

    output = SOCIAL_IMAGES / f"{slug}.jpg"
    canvas.save(output, "JPEG", quality=84, optimize=True, progressive=True)
    print(f"{output}: {output.stat().st_size:,} bytes")
