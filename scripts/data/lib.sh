#!/usr/bin/env bash
# Shared helpers for the scripts that publish project maps as Cloud Optimized
# GeoTIFFs. Source it, do not run it.
#
# Every map is uploaded twice to gs://$DATA_BUCKET/portfolio/<slug>/:
#   <name>.tif         the data, in its own CRS and values (for download and analysis)
#   <name>_visual.tif  8-bit RGBA, Web Mercator, styled with a colour table;
#                      this is the file the website draws with deck.gl
#
# Needs: gcloud (logged in, with write access to the bucket), and GDAL 3.8 or
# newer either installed or through Docker (set GDAL_DOCKER=1 to force Docker).

set -euo pipefail

: "${DATA_BUCKET:?Set DATA_BUCKET to the public bucket name, for example my-portfolio-data}"
# DRY_RUN=1 makes the files but does not upload them.
DRY_RUN="${DRY_RUN:-0}"
DATA_PREFIX="${DATA_PREFIX:-portfolio}"
GDAL_IMAGE="${GDAL_IMAGE:-ghcr.io/osgeo/gdal:ubuntu-small-3.11.0}"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
WORK_ROOT="${WORK_DIR:-$PWD/.data-work}"
PYTHON="${PYTHON:-$(python3 -c "" >/dev/null 2>&1 && echo python3 || echo python)}"

# enter_work_dir <slug>: makes and enters the working folder of a project.
enter_work_dir() {
  mkdir -p "$WORK_ROOT/$1"
  cd "$WORK_ROOT/$1"
}

# clone_repo <repo> <folder>: clones or updates github.com/ramiqcom/<repo>.
clone_repo() {
  local repo="$1" folder="$2"
  if [[ -d "$folder/.git" ]]; then
    git -C "$folder" pull --ff-only
  else
    git clone --depth 1 "https://github.com/ramiqcom/$repo.git" "$folder"
  fi
}

# Raw files of a repository, read by GDAL over HTTP without downloading.
raw_url() { printf '/vsicurl/https://raw.githubusercontent.com/ramiqcom/%s/HEAD/%s' "$1" "$2"; }

log() { printf '\n==> %s\n' "$*" >&2; }

# Run a GDAL command, locally if GDAL is installed, otherwise in Docker with the
# current directory mounted. Paths given to it must be relative to the current
# directory, or /vsicurl/ URLs.
gdal() {
  # MSYS_NO_PATHCONV stops Git Bash for Windows from rewriting /vsicurl/ paths.
  if [[ "${GDAL_DOCKER:-0}" != 1 ]] && command -v "$1" >/dev/null 2>&1; then
    MSYS_NO_PATHCONV=1 "$@"
    return
  fi
  local here
  # On Git Bash for Windows, Docker needs a Windows path and no path rewriting.
  here="$(pwd -W 2>/dev/null || pwd)"
  MSYS_NO_PATHCONV=1 docker run --rm -u "$(id -u):$(id -g)" \
    -v "$here:/work" -w /work "$GDAL_IMAGE" "$@"
}

# make_data_cog <input> <output.tif>
# Converts a raster to a COG in its own CRS, keeping its values.
make_data_cog() {
  local input="$1" output="$2"
  log "Data COG: $output"
  gdal gdal_translate "$input" "$output" -of COG \
    -co COMPRESS=DEFLATE -co PREDICTOR=YES -co BLOCKSIZE=512 \
    -co OVERVIEWS=AUTO -co OVERVIEW_RESAMPLING=NEAREST
}

# make_visual_cog <input> <colors.txt> <output.tif> <exact|interpolate> [resampling]
# Styles a one-band raster with a gdaldem colour file (value R G B A per line,
# `nv 0 0 0 0` for nodata) and writes an RGBA COG on the Web Mercator grid.
# exact: categorical data, a value gets only its own colour.
# interpolate: continuous data, colours are blended between entries.
make_visual_cog() {
  local input="$1" colors="$2" output="$3" mode="$4" resampling="${5:-NEAREST}"
  local styled="${output%.tif}_rgba_tmp.tif"
  local flag=()
  [[ "$mode" == exact ]] && flag=(-exact_color_entry)
  log "Visual COG: $output"
  gdal gdaldem color-relief "$input" "$colors" "$styled" -alpha "${flag[@]}" \
    -of GTiff -co COMPRESS=DEFLATE -co TILED=YES -co BIGTIFF=IF_SAFER
  gdal gdal_translate "$styled" "$output" -of COG \
    -co TILING_SCHEME=GoogleMapsCompatible -co COMPRESS=DEFLATE \
    -co RESAMPLING="$resampling" -co OVERVIEW_RESAMPLING=AVERAGE \
    -co BIGTIFF=IF_SAFER
  rm -f "$styled"
}

# upload <slug> <file>...
upload() {
  local slug="$1"
  shift
  local dest="gs://$DATA_BUCKET/$DATA_PREFIX/$slug/"
  if [[ "$DRY_RUN" == 1 ]]; then
    log "DRY_RUN: would upload $* to $dest"
    return
  fi
  log "Upload to $dest"
  gcloud storage cp "$@" "$dest" \
    --content-type=image/tiff --cache-control="public, max-age=86400"
  printf 'Public URL: https://storage.googleapis.com/%s/%s/%s/\n' "$DATA_BUCKET" "$DATA_PREFIX" "$slug" >&2
}
