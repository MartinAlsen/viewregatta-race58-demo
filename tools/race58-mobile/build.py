"""Rebuild Race 58's phone assets from the pinned public renderer (Pillow 12.3).

Usage: python3 build.py OUTPUT_DIRECTORY
The resulting tree has the same layout as the public handheld asset directory.
"""
import hashlib
import json
from pathlib import Path
import subprocess
import sys
import tempfile

from PIL import Image


def digest(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()


def build(output):
    here = Path(__file__).resolve().parent
    spec = json.loads((here / "sources.json").read_text())
    output.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory() as temp:
        for key, fingerprint in spec["inputs"].items():
            source = Path(temp, key)
            source.parent.mkdir(parents=True, exist_ok=True)
            subprocess.run(["curl", "-fsSL", "--retry", "2", spec["base"] + key,
                            "-o", str(source)], check=True)
            if digest(source) != fingerprint:
                raise ValueError(f"Public source changed: {key}")
            if key.endswith(".js"):
                module = next(value for name, value in spec["modules"].items()
                              if name.split("?")[0] == "./" + key)
                dest = output / module.rsplit("/", 1)[-1]
                subprocess.run(["patch", "-o", str(dest), str(source),
                                str(here / (key + ".patch"))], check=True)
                if not digest(dest).startswith(dest.stem.split("-")[-1]):
                    raise ValueError(f"Module identity mismatch: {key}")
            else:
                dest = output / spec["textureDirectory"] / source.name
                dest.parent.mkdir(parents=True, exist_ok=True)
                with Image.open(source) as image:
                    image = image.convert("RGBA" if "A" in image.getbands() else "RGB")
                    image.thumbnail((1024, 1024), Image.Resampling.LANCZOS)
                    image.save(dest, optimize=True)
                if digest(dest) != spec["textures"][source.name]:
                    raise ValueError(f"Texture identity mismatch: {key}")


if __name__ == "__main__":
    build(Path(sys.argv[1]).resolve())
