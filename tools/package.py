"""Create a clean source ZIP with index.html at its root. Python 3.8+."""
import argparse
from pathlib import Path
from zipfile import ZIP_DEFLATED, ZIP_STORED, ZipFile

ROOT = Path(__file__).resolve().parent.parent
WEB = ROOT if (ROOT / "index.html").is_file() else ROOT / "dist"
COMPRESSED = {".woff2", ".webp", ".mp3", ".mp4", ".png", ".jpeg", ".jpg"}
TYPES = COMPRESSED | {
    ".css", ".js", ".svg", ".md", ".txt", ".cjs", ".py", ".json",
    ".gif", ".ogg", ".wav", ".webm", ".ttf", ".avif", ".mjs", ".jsx", ".html",
}


def entries():
    yield WEB / "index.html", "index.html"
    for name in ("README.md", "package.json", "package-lock.json", ".editorconfig", ".gitignore"):
        yield ROOT / name, name
    for parent, folders in [(WEB, ("src", "styles", "assets", "licenses")),
                            (ROOT, ("docs", "tools", "tests", "components"))]:
        for folder in folders:
            for file in sorted((parent / folder).rglob("*")):
                relative = file.relative_to(parent)
                if any(p.startswith(".") or p == "__pycache__" for p in relative.parts):
                    continue
                if file.is_file() and not file.is_symlink() and file.suffix.lower() in TYPES:
                    yield file, relative.as_posix()


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--output", type=Path, default=ROOT / "release" / "Bloomora.zip")
    target = parser.parse_args().output
    if target.suffix.lower() != ".zip":
        parser.error("Choose a .zip output file")
    target.parent.mkdir(parents=True, exist_ok=True)
    temporary = target.with_suffix(".zip.tmp")
    with ZipFile(temporary, "w") as archive:
        for file, name in entries():
            compression = ZIP_STORED if file.suffix.lower() in COMPRESSED else ZIP_DEFLATED
            archive.write(file, name, compress_type=compression)
    with ZipFile(temporary) as archive:
        bad = archive.testzip()
        if bad:
            raise ValueError(f"Damaged file: {bad}")
    temporary.replace(target)
    print(target)


if __name__ == "__main__":
    main()
