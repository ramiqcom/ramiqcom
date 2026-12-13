# CV

The CV is written in Markdown, one file per section in [`sections/`](sections/). Edit them, then build the PDF:

```sh
pip install markdown
python build_cv.py
```

This joins the sections in file name order (`00-header.md`, `01-about-me.md`, ...) and writes `Ramadhan_CV.pdf` in this folder. Rename a file to move its section, or add one, such as `07-awards.md`. It needs Chrome, Edge or Chromium, which prints the page to PDF; set `BROWSER` to its path if it is not found. The layout is in [`style.css`](style.css).

The build also writes `Ramadhan_CV.md`, the joined Markdown that the PDF is made from. Do not edit it; edit `sections/`.

## Languages

The CV exists in English ([`sections/`](sections/), the source), Dutch ([`sections-nl/`](sections-nl/)) and Indonesian ([`sections-id/`](sections-id/)). Each folder has the same files; change a fact in all three.

```sh
python build_cv.py --lang nl    # Ramadhan_CV_NL.pdf
python build_cv.py --lang id    # Ramadhan_CV_ID.pdf
python build_cv.py --lang all   # all three
```

Publication titles stay in English, as published. `--update-citations` refreshes the counts in every language folder.

## Publications

[`sections/06-publications.md`](sections/06-publications.md) lists every publication. Each has a marker under its title:

```md
<!-- doi: 10.3390/f16081287 | citations: 5 -->
```

The final CV keeps only the 5 most cited, in the order of the section file, and drops the markers. Ties keep the earlier entry.

```sh
python build_cv.py --update-citations     # refresh the counts from Crossref, then build
python build_cv.py --top-publications 0   # keep every publication
```

Counts come from Crossref (`is-referenced-by-count`), which counts fewer citations than Google Scholar. Add a new paper with its DOI and `citations: 0`, then run `--update-citations`.

Markdown notes:

- `{.when}` and `{.meta}` under a paragraph give it the date or details style.
- The header block uses HTML (`<header markdown="1">`) so it can hold the photo next to the name.
