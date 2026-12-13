#!/usr/bin/env bash
# Publishes the forest loss year map of the Hansen Global Forest Change project.
#
# Reads the public Hansen GFC 2023 v1.11 COGs that the project made, over a
# bounding box, and uploads the result. Nothing needs to be downloaded first.
#
# Usage: DATA_BUCKET=my-portfolio-data ./hansen-global-forest-change.sh
# Options (environment variables):
#   BBOX        west south east north in degrees (default: southern and central Borneo)
#   RESOLUTION  pixel size in degrees (default 0.0005, about 55 m; the source is 0.00025)

source "$(dirname "${BASH_SOURCE[0]}")/lib.sh"

SLUG=hansen-global-forest-change
NAME=hansen_lossyear_borneo
BBOX="${BBOX:-110.0 -3.5 116.0 1.0}"
RESOLUTION="${RESOLUTION:-0.0005}"
SOURCE_PREFIX=https://storage.googleapis.com/gee-ramiqcom-bucket/cog_catalog/hansen_gfc/GFC-2023-v1.11/Hansen_GFC-2023-v1.11

read -r west south east north <<<"$BBOX"

# Hansen tiles are 10 by 10 degrees, named after their top-left corner,
# for example 00N_110E covers 0 to 10 S and 110 to 120 E.
tile_ids() {
  "$PYTHON" - "$west" "$south" "$east" "$north" <<'EOF'
import math, sys
w, s, e, n = map(float, sys.argv[1:])
for top in range(math.ceil(n / 10) * 10, math.floor(s / 10) * 10, -10):
    for left in range(math.floor(w / 10) * 10, math.ceil(e / 10) * 10, 10):
        lat = f"{abs(top):02d}{'N' if top >= 0 else 'S'}"
        lon = f"{abs(left):03d}{'E' if left >= 0 else 'W'}"
        print(f"{lat}_{lon}")
EOF
}

enter_work_dir "$SLUG"

urls=()
for id in $(tile_ids); do
  urls+=("/vsicurl/${SOURCE_PREFIX}_lossyear_${id}.tif")
done
log "Tiles: ${urls[*]}"

gdal gdalbuildvrt -te "$west" "$south" "$east" "$north" -tr "$RESOLUTION" "$RESOLUTION" \
  -r nearest -srcnodata 0 -vrtnodata 0 lossyear.vrt "${urls[@]}"

make_data_cog lossyear.vrt "$NAME.tif"

# Loss year: 1 = 2001. The palette of the project's web map. The files are
# named GFC-2023-v1.11 (loss to 2023), but sampled tiles hold values up to 25,
# so the ramp runs to 25 to draw every pixel.
cat >lossyear_colors.txt <<'EOF'
nv 0 0 0 0
0 0 0 0 0
1 255 255 224 255
5 255 215 0 255
10 255 165 0 255
14 255 69 0 255
18 255 0 0 255
25 178 34 34 255
EOF
make_visual_cog "$NAME.tif" lossyear_colors.txt "${NAME}_visual.tif" interpolate NEAREST

upload "$SLUG" "$NAME.tif" "${NAME}_visual.tif"
