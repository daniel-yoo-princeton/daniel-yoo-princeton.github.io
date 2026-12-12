"""Build Daniel_Yoo_Portfolio.pdf from index.html with headless Edge.

The page itself carries the print layout (css/style.css, @media print). This
script makes a print copy that loads every picture at full size, because lazy
images below the first screen never load in a headless print. Edge stores the
pictures losslessly, so the result is then re-compressed with PyMuPDF
(pip install pymupdf) to keep it small enough for application portals.
"""
from pathlib import Path
import re
import subprocess
import tempfile

ROOT = Path(__file__).resolve().parent.parent
EDGE = Path(r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe")
OUT = ROOT / "Daniel_Yoo_Portfolio.pdf"
WAIT_MS = 20000      # virtual time budget for images to decode before printing, ms
IMAGE_DPI = 220      # pictures above this print resolution are downsampled, dpi
JPEG_QUALITY = 82    # 0-100


def print_copy() -> str:
    html = (ROOT / "index.html").read_text(encoding="utf-8")
    html = html.replace(' loading="lazy"', "")
    # Use the full-size webp, not the 640 px phone copy.
    html = re.sub(r'srcset="[^"]*-640\.webp 640w, ([^" ]+) \d+w"', r'srcset="\1"', html)
    html = re.sub(r' sizes="[^"]*"', "", html)
    html = re.sub(r'img/(fea_spider_\w)-640\.webp', r"img/\1.webp", html)
    return html.replace("<head>", f'<head>\n<base href="{ROOT.as_uri()}/">', 1)


def compress(raw: Path) -> None:
    import pymupdf

    doc = pymupdf.open(raw)
    doc.rewrite_images(dpi_threshold=IMAGE_DPI + 10, dpi_target=IMAGE_DPI, quality=JPEG_QUALITY)
    doc.save(OUT, garbage=4, deflate=True)


def main() -> None:
    with tempfile.TemporaryDirectory() as tmp:
        page = Path(tmp) / "print.html"
        raw = Path(tmp) / "raw.pdf"
        page.write_text(print_copy(), encoding="utf-8")
        subprocess.run(
            [str(EDGE), "--headless=new", "--disable-gpu", "--no-pdf-header-footer",
             f"--user-data-dir={Path(tmp) / 'profile'}",  # never touch the open Edge
             f"--virtual-time-budget={WAIT_MS}", f"--print-to-pdf={raw}", page.as_uri()],
            check=True, timeout=180)
        compress(raw)
    print(f"{OUT.name}: {OUT.stat().st_size / 1e6:.1f} MB")


if __name__ == "__main__":
    main()
