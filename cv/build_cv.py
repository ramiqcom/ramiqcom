"""Build the CV as a PDF from its Markdown source.

    python build_cv.py                       # sections/*.md -> Ramadhan_CV.md + .pdf
    python build_cv.py --lang nl             # sections-nl/ -> Ramadhan_CV_NL.md + .pdf
    python build_cv.py --lang all            # English, Dutch and Indonesian
    python build_cv.py --top-publications 0  # keep every publication
    python build_cv.py --update-citations    # refresh citation counts from Crossref first
    python build_cv.py other_folder -o out.pdf
    python build_cv.py one_file.md -o out.pdf

The CV is written as one Markdown file per section in sections/, joined in
file name order (00-header.md, 01-about-me.md, ...). Rename a file to move its
section.

Every publication carries a marker under its title:

    <!-- doi: 10.xxxx/yyyy | citations: 7 -->

The final CV keeps only the most cited ones (5 by default, ties in source
order), in their source order, and drops the markers. The joined, filtered
Markdown is written next to the PDF. --update-citations rewrites the counts in
the section files from Crossref's is-referenced-by-count before building.

It converts the Markdown to HTML with style.css, then prints that page to PDF
with headless Chrome, Edge or Chromium. Needs Python 3.9+ and the `markdown`
package (pip install markdown). Set BROWSER to the browser's path if it is not
found.
"""

from __future__ import annotations

import argparse
import json
import os
import re
import shutil
import subprocess
import sys
import urllib.parse
import urllib.request
from pathlib import Path

try:
    import markdown
except ImportError:
    sys.exit("The markdown package is missing: pip install markdown")

HERE = Path(__file__).resolve().parent

# Each language has its own section folder and output name. English is the source.
LANGUAGES = {
    "en": ("sections", "Ramadhan_CV.pdf"),
    "nl": ("sections-nl", "Ramadhan_CV_NL.pdf"),
    "id": ("sections-id", "Ramadhan_CV_ID.pdf"),
}

BROWSER_PATHS = [
    r"C:\Program Files\Google\Chrome\Application\chrome.exe",
    r"C:\Program Files (x86)\Google\Chrome\Application\chrome.exe",
    r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe",
    r"C:\Program Files\Microsoft\Edge\Application\msedge.exe",
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
]
BROWSER_COMMANDS = ["google-chrome", "chromium", "chromium-browser", "microsoft-edge", "chrome", "msedge"]


def find_browser() -> str:
    if os.environ.get("BROWSER"):
        return os.environ["BROWSER"]
    for path in BROWSER_PATHS:
        if Path(path).exists():
            return path
    for command in BROWSER_COMMANDS:
        found = shutil.which(command)
        if found:
            return found
    sys.exit("No Chrome, Edge or Chromium found. Set BROWSER to its path.")


MARKER = re.compile(r"<!--\s*doi:\s*(?P<doi>\S+)\s*\|\s*citations:\s*(?P<count>\d+)\s*-->[ \t]*\n?")


def source_files(source: Path) -> list[Path]:
    if source.is_dir():
        files = sorted(source.glob("*.md"))
        if not files:
            sys.exit(f"No .md files in {source}")
        return files
    return [source]


def read_source(source: Path) -> str:
    """The Markdown of a file, or of every .md file in a folder in name order."""
    return "\n\n".join(f.read_text(encoding="utf-8").strip() for f in source_files(source)) + "\n"


def crossref_citations(doi: str) -> int:
    url = "https://api.crossref.org/works/" + urllib.parse.quote(doi)
    request = urllib.request.Request(url, headers={"User-Agent": "cv-build-script"})
    with urllib.request.urlopen(request, timeout=30) as response:
        return int(json.load(response)["message"]["is-referenced-by-count"])


def update_citations(source: Path) -> None:
    """Rewrite the citation count of every marker from Crossref."""
    for path in source_files(source):
        text = path.read_text(encoding="utf-8")

        def refresh(match: re.Match) -> str:
            doi = match["doi"]
            try:
                count = crossref_citations(doi)
            except Exception as error:  # keep the stored count when offline
                print(f"Kept {match['count']} for {doi}: {error}")
                return match[0]
            print(f"{count:4d}  {doi}")
            return match[0].replace(f"citations: {match['count']}", f"citations: {count}")

        new = MARKER.sub(refresh, text)
        if new != text:
            path.write_text(new, encoding="utf-8", newline="\n")


def keep_top_publications(text: str, top: int) -> str:
    """Drop all but the `top` most cited entries (### blocks with a marker)."""
    blocks = re.split(r"(?m)^(?=#{2,3} )", text)
    ranked = [i for i, block in enumerate(blocks) if MARKER.search(block)]
    if top > 0:
        ranked.sort(key=lambda i: -int(MARKER.search(blocks[i])["count"]))  # stable: ties keep order
        drop = set(ranked[top:])
        blocks = [block for i, block in enumerate(blocks) if i not in drop]
    return MARKER.sub("", "".join(blocks)).replace("\n\n\n", "\n\n")


def to_html(text: str, title: str, css: Path, lang: str = "en") -> str:
    body = markdown.markdown(
        text,
        extensions=["extra", "sane_lists"],
        output_format="html5",
    )
    return f"""<!DOCTYPE html>
<html lang="{lang}">
<head>
<meta charset="utf-8">
<title>{title}</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;600&display=block">
<style>
{css.read_text(encoding="utf-8")}
</style>
</head>
<body>
{body}
</body>
</html>
"""


def build(source: Path, output: Path, css: Path, top: int, lang: str) -> None:
    final = keep_top_publications(read_source(source), top)
    md_path = output.with_suffix(".md")
    md_path.write_text(final, encoding="utf-8", newline="\n")
    print(f"Wrote {md_path}")

    # The HTML sits in this folder, so image paths such as photo.png are
    # relative to it.
    html_path = HERE / (output.stem + ".html")
    html_path.write_text(
        to_html(final, output.stem.replace("_", " "), css, lang),
        encoding="utf-8",
    )

    command = [
        find_browser(),
        "--headless=new",
        "--disable-gpu",
        "--no-pdf-header-footer",
        "--print-to-pdf-no-header",
        "--virtual-time-budget=10000",  # let the web font load before printing
        f"--print-to-pdf={output}",
        html_path.as_uri(),
    ]
    subprocess.run(command, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    if not output.exists():
        sys.exit("The browser did not write the PDF.")
    print(f"Wrote {output}")


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("source", nargs="?", type=Path, help="section folder or file (default: the --lang folder)")
    parser.add_argument("-o", "--output", type=Path, help="PDF path (default: per --lang, in this folder)")
    parser.add_argument("--lang", default="en", choices=[*LANGUAGES, "all"], help="CV language (default: en)")
    parser.add_argument("--css", default=HERE / "style.css", type=Path)
    parser.add_argument("--top-publications", type=int, default=5, help="most cited publications to keep; 0 keeps all")
    parser.add_argument("--update-citations", action="store_true", help="refresh citation counts from Crossref first")
    args = parser.parse_args()

    langs = list(LANGUAGES) if args.lang == "all" else [args.lang]
    if (args.source or args.output) and len(langs) > 1:
        sys.exit("Give a source or output for one language at a time.")

    for lang in langs:
        folder, pdf = LANGUAGES[lang]
        source = (args.source or HERE / folder).resolve()
        output = (args.output or HERE / pdf).resolve()
        # Citation counts are per DOI, so every language is refreshed.
        if args.update_citations and lang == langs[0]:
            for path in ([source] if args.source else [HERE / f for f, _ in LANGUAGES.values()]):
                update_citations(path)
        build(source, output, args.css.resolve(), args.top_publications, lang)


if __name__ == "__main__":
    main()
