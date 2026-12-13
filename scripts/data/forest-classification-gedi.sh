#!/usr/bin/env bash
# Publishes the forest class map of the GEDI forest classification project.
#
# The notebook's final classes are committed in the repository as
# data/Forest_Shapefile.shp (field `forest`: 0 non-forest, 1 secondary forest,
# 2 primary forest). This script rasterizes that shapefile, read directly from
# GitHub, so the notebook does not need to be run again.
#
# Usage: DATA_BUCKET=my-portfolio-data ./forest-classification-gedi.sh

source "$(dirname "${BASH_SOURCE[0]}")/lib.sh"

SLUG=forest-classification-gedi
NAME=forest_class_kerinci
# About 30 m, the Landsat grid the classes were made on.
RESOLUTION="${RESOLUTION:-0.00027}"

enter_work_dir "$SLUG"

gdal gdal_rasterize "$(raw_url forest-classification-gedi data/Forest_Shapefile.shp)" "${NAME}_raw.tif" \
  -a forest -tr "$RESOLUTION" "$RESOLUTION" -tap -ot Byte -init 255 -a_nodata 255 \
  -co COMPRESS=DEFLATE -co TILED=YES

make_data_cog "${NAME}_raw.tif" "$NAME.tif"

# The colours of the notebook's output colormap.
cat >colors.txt <<'EOF'
nv 0 0 0 0
0 255 255 224 255
1 0 128 0 255
2 0 100 0 255
EOF
make_visual_cog "$NAME.tif" colors.txt "${NAME}_visual.tif" exact NEAREST

rm -f "${NAME}_raw.tif"
upload "$SLUG" "$NAME.tif" "${NAME}_visual.tif"
