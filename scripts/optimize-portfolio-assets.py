from pathlib import Path
from PIL import Image, ImageDraw, ImageFont
import math

ROOT = Path(r"D:\portfolio\portfolio")
PROJECT_DIR = ROOT / "public" / "images" / "projects"
PUBLIC_IMAGES = ROOT / "public" / "images"
PROFILE_SOURCE = ROOT / "src" / "assets" / "profile.webp"

def font(size, bold=False):
    candidates = [
        Path(r"C:\Windows\Fonts\seguisb.ttf") if bold else Path(r"C:\Windows\Fonts\segoeui.ttf"),
        Path(r"C:\Windows\Fonts\arialbd.ttf") if bold else Path(r"C:\Windows\Fonts\arial.ttf"),
    ]
    for candidate in candidates:
        if candidate.exists():
            return ImageFont.truetype(str(candidate), size)
    return ImageFont.load_default()

def save_webp(source, destination, width, quality=76):
    image = Image.open(source).convert("RGB")
    if image.width > width:
        height = round(image.height * width / image.width)
        image = image.resize((width, height), Image.Resampling.LANCZOS)
    image.save(destination, "WEBP", quality=quality, method=6)
    print(f"{destination.relative_to(ROOT)}: {image.width}x{image.height}, {destination.stat().st_size:,} bytes")

# Crop the portrait to the exact 4:5 composition used by the UI before resizing.
PUBLIC_IMAGES.mkdir(parents=True, exist_ok=True)
def save_profile(width, name):
    image = Image.open(PROFILE_SOURCE).convert("RGB")
    ratio = 4 / 5
    if image.width / image.height > ratio:
        crop_width = round(image.height * ratio)
        left = (image.width - crop_width) // 2
        image = image.crop((left, 0, left + crop_width, image.height))
    else:
        crop_height = round(image.width / ratio)
        top = max(0, (image.height - crop_height) // 2)
        image = image.crop((0, top, image.width, top + crop_height))
    height = round(width / ratio)
    image = image.resize((width, height), Image.Resampling.LANCZOS)
    target = PUBLIC_IMAGES / name
    image.save(target, "WEBP", quality=82, method=6)
    print(f"{target.relative_to(ROOT)}: {width}x{height}, {target.stat().st_size:,} bytes")

for width, name in [(360, "profile-360.webp"), (560, "profile-560.webp"), (760, "profile.webp")]:
    save_profile(width, name)

# Responsive project images. Keep originals as high-resolution case-study assets.
for source in sorted(PROJECT_DIR.glob("*.webp")):
    if any(source.stem.endswith(f"-{variant}") for variant in (400, 640, 960, 1280)):
        continue
    for width in (400, 640, 960, 1280):
        target = PROJECT_DIR / f"{source.stem}-{width}.webp"
        save_webp(source, target, width, quality=76)

# A precise, vector-based Smart City architecture visual with legible technical labels.
svg = r'''<svg xmlns="http://www.w3.org/2000/svg" width="1800" height="620" viewBox="0 0 1800 620" role="img" aria-labelledby="title desc">
<title id="title">Smart City Real-Time Data Pipeline Architecture</title>
<desc id="desc">Python IoT event producers publish five Kafka topics, Spark Structured Streaming applies schema validation, event-time processing and watermarking, and curated Parquet outputs are checkpointed across two Spark workers.</desc>
<defs>
  <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#0B1424"/><stop offset="1" stop-color="#111F35"/></linearGradient>
  <linearGradient id="gold" x1="0" y1="0" x2="1" y2="0"><stop stop-color="#F5C15A"/><stop offset="1" stop-color="#D99B32"/></linearGradient>
  <linearGradient id="teal" x1="0" y1="0" x2="1" y2="0"><stop stop-color="#48C6C0"/><stop offset="1" stop-color="#2E9EAD"/></linearGradient>
  <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="12" stdDeviation="14" flood-color="#020817" flood-opacity=".28"/></filter>
  <marker id="arrow" markerWidth="10" markerHeight="10" refX="8" refY="3" orient="auto"><path d="M0 0 L8 3 L0 6" fill="none" stroke="#8EA6C4" stroke-width="1.4"/></marker>
  <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0V40" fill="none" stroke="#8EA6C4" stroke-opacity=".055"/></pattern>
</defs>
<rect width="1800" height="620" rx="34" fill="url(#bg)"/>
<rect width="1800" height="620" rx="34" fill="url(#grid)"/>
<circle cx="1530" cy="95" r="260" fill="#DDA43B" opacity=".045"/>
<circle cx="260" cy="570" r="260" fill="#36B7C2" opacity=".045"/>
<text x="62" y="76" fill="#F4F7FC" font-family="Arial, sans-serif" font-size="33" font-weight="700" letter-spacing="1.4">SMART CITY · REAL-TIME DATA PIPELINE</text>
<text x="64" y="112" fill="#9AABC1" font-family="Arial, sans-serif" font-size="18">Python IoT simulation  →  Kafka  →  Spark Structured Streaming  →  Curated Parquet</text>
<g filter="url(#shadow)">
  <rect x="58" y="158" width="355" height="340" rx="22" fill="#14243A" stroke="#DDA43B" stroke-opacity=".58" stroke-width="2"/>
  <rect x="58" y="158" width="355" height="7" rx="4" fill="url(#gold)"/>
  <rect x="438" y="158" width="405" height="340" rx="22" fill="#14243A" stroke="#DDA43B" stroke-opacity=".58" stroke-width="2"/>
  <rect x="438" y="158" width="405" height="7" rx="4" fill="url(#gold)"/>
  <rect x="868" y="158" width="440" height="340" rx="22" fill="#14243A" stroke="#49C4BF" stroke-opacity=".65" stroke-width="2"/>
  <rect x="868" y="158" width="440" height="7" rx="4" fill="url(#teal)"/>
  <rect x="1333" y="158" width="409" height="340" rx="22" fill="#14243A" stroke="#49C4BF" stroke-opacity=".65" stroke-width="2"/>
  <rect x="1333" y="158" width="409" height="7" rx="4" fill="url(#teal)"/>
</g>
<g font-family="Arial, sans-serif">
  <text x="86" y="207" fill="#F5C15A" font-size="17" font-weight="700" letter-spacing="1">01 · EVENT PRODUCERS</text>
  <text x="86" y="239" fill="#E7EDF6" font-size="23" font-weight="700">Python IoT Simulation</text>
  <g fill="#1C314B" stroke="#526783" stroke-opacity=".65">
    <rect x="86" y="267" width="140" height="54" rx="11"/><rect x="242" y="267" width="140" height="54" rx="11"/>
    <rect x="86" y="335" width="140" height="54" rx="11"/><rect x="242" y="335" width="140" height="54" rx="11"/>
    <rect x="86" y="403" width="296" height="54" rx="11"/>
  </g>
  <g fill="#DCE6F2" font-size="17" font-weight="600" text-anchor="middle">
    <text x="156" y="300">Vehicle events</text><text x="312" y="300">GPS updates</text>
    <text x="156" y="368">Traffic cameras</text><text x="312" y="368">Weather readings</text>
    <text x="234" y="436">Emergency alerts</text>
  </g>
  <text x="466" y="207" fill="#F5C15A" font-size="17" font-weight="700" letter-spacing="1">02 · MESSAGE BROKER</text>
  <text x="466" y="239" fill="#E7EDF6" font-size="23" font-weight="700">Apache Kafka · 5 Topics</text>
  <g fill="#1C314B" stroke="#DDA43B" stroke-opacity=".4">
    <rect x="466" y="267" width="349" height="36" rx="9"/><rect x="466" y="311" width="349" height="36" rx="9"/>
    <rect x="466" y="355" width="349" height="36" rx="9"/><rect x="466" y="399" width="349" height="36" rx="9"/>
    <rect x="466" y="443" width="349" height="36" rx="9"/>
  </g>
  <g fill="#E4EBF5" font-family="Consolas, monospace" font-size="16">
    <text x="485" y="291">vehicle_data</text><text x="485" y="335">gps_data</text>
    <text x="485" y="379">traffic_data</text><text x="485" y="423">weather_data</text><text x="485" y="467">emergency_data</text>
  </g>
  <text x="896" y="207" fill="#56D0C9" font-size="17" font-weight="700" letter-spacing="1">03 · STREAM PROCESSING</text>
  <text x="896" y="239" fill="#E7EDF6" font-size="23" font-weight="700">Spark Structured Streaming</text>
  <g fill="#1B3447" stroke="#49C4BF" stroke-opacity=".45">
    <rect x="896" y="267" width="384" height="52" rx="11"/><rect x="896" y="331" width="384" height="52" rx="11"/>
    <rect x="896" y="395" width="184" height="64" rx="11"/><rect x="1096" y="395" width="184" height="64" rx="11"/>
  </g>
  <g fill="#E2F4F1" text-anchor="middle">
    <text x="1088" y="299" font-size="18" font-weight="600">JSON schema validation</text>
    <text x="1088" y="363" font-size="18" font-weight="600">Event-time processing</text>
    <text x="988" y="423" font-size="17" font-weight="700">2-minute</text><text x="988" y="445" font-size="16">watermarks</text>
    <text x="1188" y="423" font-size="17" font-weight="700">Checkpointed</text><text x="1188" y="445" font-size="16">writes</text>
  </g>
  <text x="1361" y="207" fill="#56D0C9" font-size="17" font-weight="700" letter-spacing="1">04 · CURATED STORAGE</text>
  <text x="1361" y="239" fill="#E7EDF6" font-size="23" font-weight="700">Parquet Outputs</text>
  <g fill="#1B3447" stroke="#49C4BF" stroke-opacity=".45">
    <rect x="1361" y="267" width="352" height="67" rx="12"/><rect x="1361" y="350" width="352" height="67" rx="12"/>
  </g>
  <g fill="#E2F4F1">
    <text x="1386" y="294" font-size="18" font-weight="700">Curated stream data</text>
    <text x="1386" y="317" font-size="15">Structured, analytics-ready files</text>
    <text x="1386" y="377" font-size="18" font-weight="700">Replay &amp; recovery</text>
    <text x="1386" y="400" font-size="15">Durable checkpoints per query</text>
  </g>
</g>
<g stroke="#8EA6C4" stroke-width="2.4" fill="none" marker-end="url(#arrow)">
  <path d="M414 330H431"/><path d="M844 330H861"/><path d="M1309 330H1326"/>
</g>
<rect x="58" y="528" width="1684" height="58" rx="14" fill="#0D192A" stroke="#314760" stroke-opacity=".85"/>
<g font-family="Arial, sans-serif" fill="#AFC0D4" font-size="17">
  <text x="88" y="563">DOCKERIZED SERVICES</text>
  <text x="345" y="563" fill="#F2C15D">Kafka Broker</text><text x="545" y="563">·</text>
  <text x="580" y="563" fill="#57CFC8">Spark Master</text><text x="766" y="563">·</text>
  <text x="801" y="563" fill="#57CFC8">2 Spark Workers</text><text x="1018" y="563">·</text>
  <text x="1054" y="563">Python Producers</text><text x="1275" y="563">·</text>
  <text x="1310" y="563">JSON Events → Parquet</text>
</g>
</svg>'''
(PROJECT_DIR / "smart-city-streaming-architecture.svg").write_text(svg, encoding="utf-8")
print("Created public/images/projects/smart-city-streaming-architecture.svg")

# Social banner: portfolio identity, project domain, and original portrait.
W, H = 1200, 630
canvas = Image.new("RGB", (W, H), "#0E1420")
pixels = canvas.load()
for y in range(H):
    for x in range(W):
        glow = max(0.0, 1 - math.sqrt(((x - 930) / 650) ** 2 + ((y - 90) / 520) ** 2))
        pixels[x, y] = (
            min(255, 14 + int(10 * glow)),
            min(255, 20 + int(12 * glow)),
            min(255, 32 + int(22 * glow)),
        )
draw = ImageDraw.Draw(canvas, "RGBA")
for x in range(50, W, 48):
    draw.line((x, 0, x, H), fill=(142, 166, 196, 12), width=1)
for y in range(20, H, 48):
    draw.line((0, y, W, y), fill=(142, 166, 196, 12), width=1)
draw.ellipse((790, -220, 1400, 390), fill=(221, 164, 59, 22))
draw.rounded_rectangle((58, 52, 1142, 578), radius=30, outline=(227, 236, 246, 36), width=2, fill=(15, 24, 39, 210))
draw.rounded_rectangle((90, 92, 100, 208), radius=5, fill=(242, 184, 75, 255))
draw.text((128, 94), "DATA ENGINEERING PORTFOLIO", font=font(19, True), fill="#F2B84B")
draw.text((126, 157), "Muhammad", font=font(58, True), fill="#F5F7FB")
draw.text((126, 224), "Mostafa Saadawy", font=font(58, True), fill="#F5F7FB")
draw.text((130, 317), "Building reliable batch & streaming data platforms", font=font(24), fill="#BECADD")
draw.text((130, 362), "Python  ·  SQL  ·  Spark  ·  Kafka  ·  Airflow", font=font(22, True), fill="#F2C15D")
draw.rounded_rectangle((128, 432, 616, 492), radius=15, fill=(221, 164, 59, 32), outline=(221, 164, 59, 120), width=2)
draw.text((153, 450), "PROJECTS  /  ARCHITECTURE  /  ANALYTICS", font=font(16, True), fill="#F3D79F")

portrait = Image.open(PROFILE_SOURCE).convert("RGB")
portrait = portrait.resize((330, round(portrait.height * 330 / portrait.width)), Image.Resampling.LANCZOS)
portrait_top = max(0, (portrait.height - 420) // 2)
portrait = portrait.crop((0, portrait_top, 330, portrait_top + 420))
mask = Image.new("L", portrait.size, 0)
ImageDraw.Draw(mask).rounded_rectangle((0, 0, 329, 419), radius=24, fill=255)
draw.rounded_rectangle((770, 102, 1115, 544), radius=30, fill=(221, 164, 59, 255))
canvas.paste(portrait, (778, 110), mask)
draw = ImageDraw.Draw(canvas, "RGBA")
draw.rounded_rectangle((798, 514, 1095, 557), radius=12, fill=(9, 17, 29, 235), outline=(221, 164, 59, 120), width=1)
draw.text((824, 527), "OPEN TO DATA ENGINEERING ROLES", font=font(13, True), fill="#F6E2B4")
out = ROOT / "public" / "og-image.jpg"
canvas.save(out, "JPEG", quality=90, optimize=True, progressive=True)
print(f"Created public/og-image.jpg: {out.stat().st_size:,} bytes")
