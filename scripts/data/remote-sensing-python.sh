#!/usr/bin/env bash
# Publishes the oil palm change map of the "Oil palm mapping with Sentinel-1"
# notebook in the Remote Sensing with Python collection.
#
# The notebook's change result is committed in the repository as
# notebook/oil_palm_mapping_s1/oil_palm_change_2020-2024.geojson (field `val`:
# 1 oil palm loss, 2 oil palm growth). This script rasterizes it, read directly
# from GitHub, so the notebook does not need to be run again.
#
# Usage: DATA_BUCKET=my-portfolio-data ./remote-sensing-python.sh

source "$(dirname "${BASH_SOURCE[0]}")/lib.sh"

SLUG=remote-sensing-python
NAME=oil_palm_change_2020_2024
# About 30 m, the grid of the notebook.
RESOLUTION="${RESOLUTION:-0.00027}"

enter_work_dir "$SLUG"

gdal gdal_rasterize \
  "$(raw_url remote-sensing-python notebook/oil_palm_mapping_s1/oil_palm_change_2020-2024.geojson)" \
  "${NAME}_raw.tif" -a val -tr "$RESOLUTION" "$RESOLUTION" -tap -ot Byte -init 0 -a_nodata 0 \
  -co COMPRESS=DEFLATE -co TILED=YES

make_data_cog "${NAME}_raw.tif" "$NAME.tif"

cat >colors.txt <<'EOF'
nv 0 0 0 0
0 0 0 0 0
1 56 189 248 255
2 249 115 22 255
EOF
make_visual_cog "$NAME.tif" colors.txt "${NAME}_visual.tif" exact NEAREST

rm -f "${NAME}_raw.tif"
upload "$SLUG" "$NAME.tif" "${NAME}_visual.tif"
