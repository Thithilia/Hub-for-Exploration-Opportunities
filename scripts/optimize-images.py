"""Create WebP derivatives for local HTML images while retaining originals."""
from pathlib import Path
from html import unescape
import re
from PIL import Image, ImageDraw, ImageFont, ImageOps

ROOT = Path(__file__).resolve().parents[1]
made = set()


def webp(source, limit=1600):
    target = source.with_name(source.stem + "-web.webp")
    if target in made: return target
    with Image.open(source) as original:
        image = ImageOps.exif_transpose(original)
        image.thumbnail((limit, limit), Image.Resampling.LANCZOS)
        if image.mode not in ("RGB", "RGBA"): image = image.convert("RGBA" if "transparency" in image.info else "RGB")
        for quality in (84, 78, 72, 65, 58):
            image.save(target, "WEBP", quality=quality, method=6)
            if target.stat().st_size <= 200_000: break
        while target.stat().st_size > 200_000 and max(image.size) > 700:
            image.thumbnail((int(image.width * .85), int(image.height * .85)), Image.Resampling.LANCZOS)
            image.save(target, "WEBP", quality=70, method=6)
    made.add(target)
    return target


def main():
    for lang in ("vi", "en", "fr"):
        for path in (ROOT / lang).rglob("*.html"):
            if "Not_included" in path.parts: continue
            content = path.read_bytes().decode("utf-8-sig")
            index = 0
            first_section_end = content.lower().find("</section>") if path.name == "index.html" else -1
            def image_tag(match):
                nonlocal index
                tag = match.group()
                index += 1
                src = re.search(r'''\bsrc\s*=\s*(["'])(.*?)\1''', tag, re.I | re.S)
                if not src: return tag
                value = unescape(src.group(2))
                if ":" in value or value.startswith("//"): return tag
                source = (path.parent / value.split("?")[0]).resolve()
                if source.is_file() and source.suffix.lower() in (".png", ".jpg", ".jpeg"):
                    target = webp(source)
                    new_value = value.replace(Path(value).name, target.name)
                    tag = tag[:src.start(2)] + new_value + tag[src.end(2):]
                if (index > 1 or (first_section_end >= 0 and match.start() > first_section_end)) and not re.search(r"\bloading\s*=", tag, re.I):
                    tag = re.sub(r"\s*/?>$", lambda m: ' loading="lazy"' + m.group(), tag)
                return tag
            updated = re.sub(r"<img\b[^>]*>", image_tag, content, flags=re.I)
            if updated != content: path.write_bytes(updated.encode("utf-8"))
    hero = ROOT / "image/cartwheel-galaxy-webb.webp"
    if hero.exists():
        optimized = webp(hero)
        css = ROOT / "assets/home.css"
        content = css.read_bytes().decode("utf-8-sig")
        css.write_bytes(content.replace("cartwheel-galaxy-webb.webp", optimized.name).encode("utf-8"))
    cover = ROOT / "assets/og-cover.jpg"
    with Image.open(hero) as original:
        image = ImageOps.fit(original.convert("RGB"), (1200, 630), centering=(.56, .5))
    shade = Image.new("RGBA", image.size)
    draw = ImageDraw.Draw(shade)
    for x in range(1200):
        draw.line((x, 0, x, 630), fill=(5, 15, 35, int(225 * max(0, 1 - x / 960))))
    image = Image.alpha_composite(image.convert("RGBA"), shade)
    draw = ImageDraw.Draw(image)
    def font(name, size):
        try: return ImageFont.truetype(name, size)
        except OSError: return ImageFont.truetype("DejaVuSans.ttf", size)
    draw.text((60, 150), "HEO", font=font("C:/Windows/Fonts/georgia.ttf", 100), fill="white")
    draw.text((65, 280), "Hub for Exploration", font=font("C:/Windows/Fonts/arial.ttf", 42), fill="white")
    draw.text((65, 332), "Opportunities", font=font("C:/Windows/Fonts/arial.ttf", 42), fill="white")
    draw.text((65, 590), "Image credit: NASA, ESA, CSA, STScI, Webb ERO Production Team", font=font("C:/Windows/Fonts/arial.ttf", 15), fill="white")
    image.convert("RGB").save(cover, "JPEG", quality=88, optimize=True)
    print(f"Created {len(made)} WebP derivatives and {cover.name}")


if __name__ == "__main__":
    main()
