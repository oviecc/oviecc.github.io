#!/usr/bin/env bash
# Builds site/cv.pdf (the "Download CV" file) from the print layout of site/index.html.
# GitHub Actions runs this on every push; run it locally to preview the PDF.
set -euo pipefail
cd "$(dirname "$0")/.."

browser=""
for b in google-chrome-stable google-chrome chromium chromium-browser; do
  if command -v "$b" >/dev/null 2>&1; then browser="$b"; break; fi
done
[ -n "$browser" ] || { echo "build-cv: needs Chromium or Google Chrome" >&2; exit 1; }

# CI runners can't use Chrome's sandbox; locally it stays on.
"$browser" --headless --disable-gpu ${CI:+--no-sandbox} --no-pdf-header-footer \
  --print-to-pdf="$PWD/site/cv.pdf" "file://$PWD/site/index.html"

# Fail rather than publish a CV with missing sections.
if command -v pdftotext >/dev/null 2>&1; then
  text=$(pdftotext site/cv.pdf -)
  [[ $text == *Interswitch* ]] || { echo "build-cv: CV content missing from cv.pdf" >&2; exit 1; }
fi
echo "Built site/cv.pdf"
