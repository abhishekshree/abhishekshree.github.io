# /// script
# requires-python = ">=3.11"
# dependencies = ["pillow", "pillow-heif"]
# ///
"""Build browser-friendly gallery images from a downloaded photo folder."""

import argparse
import io
import json
from pathlib import Path
from urllib.parse import quote

from PIL import Image, ImageCms, ImageOps
from pillow_heif import register_heif_opener

register_heif_opener()

ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "public" / "static" / "photography"
MANIFEST = ROOT / "data" / "photography.json"
EXTENSIONS = {".jpg", ".jpeg", ".png", ".heic", ".heif", ".webp"}


def prepare_image(path):
    with Image.open(path) as source:
        image = ImageOps.exif_transpose(source)
        mode = "RGBA" if "A" in image.getbands() else "RGB"
        profile = image.info.get("icc_profile")
        image = image.convert(mode)
        if profile:
            image = ImageCms.profileToProfile(
                image, io.BytesIO(profile), ImageCms.createProfile("sRGB"), outputMode=mode
            )
        return image


def import_photo(path, existing):
    name = path.name + ".webp"
    full = OUTPUT / "full" / name
    preview = OUTPUT / "preview" / name
    small = OUTPUT / "small" / name
    image = prepare_image(path)
    if not full.exists() or full.stat().st_mtime < path.stat().st_mtime:
        image.save(full, quality=95, method=5)
    if not preview.exists() or preview.stat().st_mtime < path.stat().st_mtime:
        thumbnail = image.copy()
        thumbnail.thumbnail((1200, 1200), Image.Resampling.LANCZOS)
        thumbnail.save(preview, quality=91, method=5)
    if not small.exists() or small.stat().st_mtime < path.stat().st_mtime:
        thumbnail = image.copy()
        thumbnail.thumbnail((640, 640), Image.Resampling.LANCZOS)
        thumbnail.save(small, quality=86, method=5)

    with Image.open(preview) as thumbnail:
        preview_width = thumbnail.width
    with Image.open(small) as thumbnail:
        small_width = thumbnail.width

    return {
        **existing,
        "id": path.name,
        "alt": existing.get("alt", "Photograph"),
        "width": image.width,
        "height": image.height,
        "src": f"/static/photography/preview/{quote(name)}",
        "previewWidth": preview_width,
        "small": f"/static/photography/small/{quote(name)}",
        "smallWidth": small_width,
        "full": f"/static/photography/full/{quote(name)}",
    }


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("folder", type=Path)
    args = parser.parse_args()
    if not args.folder.is_dir():
        parser.error("Select a directory containing your downloaded photos.")

    existing = json.loads(MANIFEST.read_text()) if MANIFEST.exists() else []
    existing_by_id = {photo["id"]: photo for photo in existing}
    sources = {
        path.name: path for path in sorted(args.folder.iterdir())
        if path.is_file() and path.suffix.lower() in EXTENSIONS
    }
    if not sources:
        parser.error("The directory contains no supported images.")

    (OUTPUT / "full").mkdir(parents=True, exist_ok=True)
    (OUTPUT / "preview").mkdir(parents=True, exist_ok=True)
    (OUTPUT / "small").mkdir(parents=True, exist_ok=True)
    ordered = dict.fromkeys([*existing_by_id, *sources])
    photos = []
    for name in ordered:
        if name in sources:
            photos.append(import_photo(sources[name], existing_by_id.get(name, {})))
            print(f"Prepared {name}", flush=True)
        else:
            photos.append(existing_by_id[name])
    MANIFEST.write_text(json.dumps(photos, indent=2, ensure_ascii=False) + "\n")
    print(f"Gallery contains {len(photos)} photos.")


if __name__ == "__main__":
    main()
