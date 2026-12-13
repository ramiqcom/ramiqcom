#!/usr/bin/env bash
# Runs the Meta crown delineation notebook and publishes its tree crowns.
#
# 1. Clones github.com/ramiqcom/meta-crown-delineation.
# 2. Runs crown_delineation.ipynb headless with uv, on the ROI in input/
#    (by default the Vondelpark sample, about 24 ha in Amsterdam).
# 3. Publishes:
#    - the Meta canopy height mosaic as a data COG,
#    - the crowns rasterized by tree height (0.5 m, Web Mercator) as a data COG
#      and as the styled COG the website draws.
#
# Needs: git, uv (https://docs.astral.sh/uv/), GDAL (or Docker), gcloud.
# Usage: DATA_BUCKET=my-portfolio-data ./meta-crown-delineation.sh
# To map another area, set ROI to a vector file; it replaces the sample ROI.
# REPO_DIR=/path/to/meta-crown-delineation skips the clone and the notebook and
# publishes the outputs already in that checkout.

source "$(dirname "${BASH_SOURCE[0]}")/lib.sh"

SLUG=meta-crown-delineation
META_VERSION="${META_VERSION:-v2}"

enter_work_dir "$SLUG"
if [[ -n "${REPO_DIR:-}" ]]; then
  # Use the outputs of a checkout where the notebook has already run.
  log "Use the outputs in $REPO_DIR"
  mkdir -p repo/output
  cp "$REPO_DIR/output/meta_chm_${META_VERSION}_mosaic.tif" "$REPO_DIR/output/tree_crowns.geojson" repo/output/
else
  clone_repo meta-crown-delineation repo

  if [[ -n "${ROI:-}" ]]; then
    rm -f repo/input/*
    cp "$ROI" repo/input/
  fi

  log "Run the notebook"
  (
    cd repo
    uv sync
    uv run jupyter nbconvert --to notebook --execute crown_delineation.ipynb \
      --output executed.ipynb --ExecutePreprocessor.timeout=3600
  )
fi

chm="repo/output/meta_chm_${META_VERSION}_mosaic.tif"
crowns=repo/output/tree_crowns.geojson
[[ -f "$chm" && -f "$crowns" ]] || { echo "The notebook did not write $chm and $crowns" >&2; exit 1; }

make_data_cog "$chm" canopy_height.tif

log "Rasterize the crowns by tree height"
gdal ogr2ogr -t_srs EPSG:3857 -f GPKG crowns_3857.gpkg "$crowns"
gdal gdal_rasterize crowns_3857.gpkg crowns_raw.tif -a tree_height -tr 0.5 0.5 -tap \
  -ot Float32 -init 0 -a_nodata 0 -co COMPRESS=DEFLATE -co TILED=YES
make_data_cog crowns_raw.tif tree_crowns_height.tif

# The notebook's canopy height colours, from the 3 m threshold to 30 m.
cat >colors.txt <<'EOF'
nv 0 0 0 0
0 0 0 0 0
2.99 0 0 0 0
3 255 255 229 255
6 247 252 185 255
10 217 240 163 255
13 173 221 142 255
17 120 198 121 255
20 65 171 93 255
23 35 132 67 255
27 0 104 55 255
30 0 69 41 255
EOF
make_visual_cog tree_crowns_height.tif colors.txt tree_crowns_visual.tif interpolate NEAREST

rm -f crowns_raw.tif crowns_3857.gpkg
upload "$SLUG" canopy_height.tif tree_crowns_height.tif tree_crowns_visual.tif
