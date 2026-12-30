
#!/usr/bin/env python3
# -*- coding: utf-8 -*-

"""
BIOFARMA - Verificador de imágenes
----------------------------------
Comprueba:
- Imágenes existentes en static/images.
- Archivos dañados.
- Dimensiones y tamaño.
- Referencias a imágenes inexistentes en HTML, CSS y JS.

No modifica ni elimina archivos.
"""

from pathlib import Path
import re
import sys
from datetime import datetime

ROOT = Path(__file__).resolve().parent.parent
IMAGE_DIR = ROOT / "static" / "images"
REPORT_DIR = ROOT / "scripts" / "reportes"

EXTENSIONS = {
    ".jpg", ".jpeg", ".png", ".webp", ".gif", ".svg", ".avif"
}

SOURCE_EXTENSIONS = {".html", ".css", ".js"}
IMAGE_PATTERN = re.compile(
    r"""(?:url\(\s*['"]?([^'"()\s]+)|(?:src|href)\s*=\s*['"]([^'"]+)['"])""",
    re.IGNORECASE
)


def image_dimensions(path):
    """Obtiene dimensiones sin depender de librerías externas."""
    try:
        data = path.read_bytes()

        if data.startswith(b"\xff\xd8"):
            from struct import unpack
            pos = 2
            while pos < len(data):
                if data[pos] != 0xFF:
                    pos += 1
                    continue
                marker = data[pos + 1]
                pos += 2
                if marker in (0xD8, 0xD9):
                    continue
                length = unpack(">H", data[pos:pos + 2])[0]
                if marker in (0xC0, 0xC1, 0xC2, 0xC3,
                              0xC5, 0xC6, 0xC7, 0xC9,
                              0xCA, 0xCB, 0xCD, 0xCE, 0xCF):
                    height, width = unpack(">HH", data[pos + 3:pos + 7])
                    return width, height
                pos += length

        if data.startswith(b"\x89PNG\r\n\x1a\n"):
            from struct import unpack
            return unpack(">II", data[16:24])

        if data.startswith((b"GIF87a", b"GIF89a")):
            from struct import unpack
            return unpack("<HH", data[6:10])

        if data.startswith(b"RIFF") and data[8:12] == b"WEBP":
            if data[12:16] == b"VP8X":
                w = int.from_bytes(data[24:27], "little") + 1
                h = int.from_bytes(data[27:30], "little") + 1
                return w, h

        if path.suffix.lower() == ".svg":
            return "vectorial", "vectorial"

    except (OSError, ValueError, IndexError):
        return None

    return None


def valid_image(path):
    """Comprueba que el archivo tenga una estructura reconocible."""
    try:
        data = path.read_bytes()
        ext = path.suffix.lower()

        signatures = {
            ".jpg": data.startswith(b"\xff\xd8\xff"),
            ".jpeg": data.startswith(b"\xff\xd8\xff"),
            ".png": data.startswith(b"\x89PNG\r\n\x1a\n"),
            ".gif": data.startswith((b"GIF87a", b"GIF89a")),
            ".webp": data.startswith(b"RIFF") and data[8:12] == b"WEBP",
            ".svg": b"<svg" in data[:4096].lower()
        }

        if ext == ".avif":
            return len(data) > 16 and data[4:12].find(b"ftyp") >= 0

        return signatures.get(ext, len(data) > 0) and len(data) > 0

    except OSError:
        return False


def discover_images():
    if not IMAGE_DIR.exists():
        print(f"ERROR: No existe {IMAGE_DIR}")
        return []

    return sorted(
        p for p in IMAGE_DIR.rglob("*")
        if p.is_file() and p.suffix.lower() in EXTENSIONS
    )


def check_references():
    missing = []
    for folder in ("templates", "static"):
        base = ROOT / folder
        if not base.exists():
            continue

        for source in base.rglob("*"):
            if not source.is_file() or source.suffix.lower() not in SOURCE_EXTENSIONS:
                continue

            try:
                content = source.read_text(encoding="utf-8")
            except (OSError, UnicodeDecodeError):
                continue

            for match in IMAGE_PATTERN.finditer(content):
                ref = (match.group(1) or match.group(2)).split("?")[0].split("#")[0]

                if not ref or ref.startswith(("http:", "https:", "data:", "//", "tel:", "mailto:", "{")):
                    continue

                if "{{" in ref or "{%" in ref:
                    continue

                if ref.startswith("/"):
                    candidate = ROOT / ref.lstrip("/")
                elif ref.startswith("static/"):
                    candidate = ROOT / ref
                else:
                    candidate = source.parent / ref

                if not candidate.exists():
                    missing.append((str(source.relative_to(ROOT)), ref))

    return missing


def main():
    print("\n===================================")
    print(" BIOFARMA - AUDITORÍA DE IMÁGENES")
    print("===================================\n")

    images = discover_images()
    damaged = []
    total_bytes = 0
    lines = []

    print(f"Imágenes encontradas: {len(images)}\n")

    for path in images:
        size = path.stat().st_size
        total_bytes += size
        dimensions = image_dimensions(path)
        valid = valid_image(path)

        status = "OK" if valid else "DAÑADA"
        dims = f"{dimensions[0]}x{dimensions[1]}" if dimensions else "No detectadas"

        relative = str(path.relative_to(ROOT))
        line = f"{status:7} | {dims:18} | {size / 1024:9.2f} KB | {relative}"

        print(line)
        lines.append(line)

        if not valid:
            damaged.append(relative)

    missing = check_references()

    print("\n========== RESUMEN ==========")
    print(f"Imágenes revisadas: {len(images)}")
    print(f"Imágenes dañadas: {len(damaged)}")
    print(f"Referencias posiblemente faltantes: {len(missing)}")
    print(f"Peso total: {total_bytes / (1024 * 1024):.2f} MB")

    if damaged:
        print("\nIMÁGENES DAÑADAS:")
        for item in damaged:
            print(" -", item)

    if missing:
        print("\nREFERENCIAS NO ENCONTRADAS:")
        for source, ref in missing:
            print(f" - {source}: {ref}")

    REPORT_DIR.mkdir(parents=True, exist_ok=True)
    report = REPORT_DIR / (
        "imagenes_" + datetime.now().strftime("%Y%m%d_%H%M%S") + ".txt"
    )

    report.write_text(
        "BIOFARMA - INFORME DE IMÁGENES\n\n"
        + "\n".join(lines)
        + "\n\n"
        + f"Total: {len(images)}\n"
        + f"Dañadas: {len(damaged)}\n"
        + f"Referencias faltantes: {len(missing)}\n",
        encoding="utf-8"
    )

    print(f"\nInforme guardado en: {report.relative_to(ROOT)}")
    print("\nAuditoría finalizada.\n")


if __name__ == "__main__":
    main()
