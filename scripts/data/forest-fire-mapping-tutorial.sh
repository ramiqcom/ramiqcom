#!/usr/bin/env bash
# Runs the forest fire mapping tutorial and publishes its fire alert grid.
#
# 1. Clones github.com/ramiqcom/forest-fire-mapping-tutorial.
# 2. Runs steps 1 and 2 of the tutorial with Docker Compose: NASA FIRMS alerts
#    per province, then the alert count per cell of about 1 km.
# 3. Publishes the grid as a data COG and as the styled COG the website draws.
#
# Defaults are the tutorial's: Kalimantan Tengah, 2026-08-01 to 2026-10-31.
# If you change the area or period, update the map caption in portfolio.ts.
#
# Needs: git, Docker with Compose, GDAL (or Docker), gcloud, and a free NASA
# FIRMS MAP_KEY: https://firms.modaps.eosdis.nasa.gov/api/map_key/
# Usage: DATA_BUCKET=my-portfolio-data FIRMS_MAP_KEY=... ./forest-fire-mapping-tutorial.sh
# REPO_DIR=/path/to/forest-fire-mapping-tutorial skips the run (and the MAP_KEY)
# and publishes the newest grid already in that checkout.
# Optional: COUNTRY, PROVINCES, AOI_NAME, AOI_TITLE, START_DATE, END_DATE (see the tutorial).

source "$(dirname "${BASH_SOURCE[0]}")/lib.sh"
[[ -n "${REPO_DIR:-}" ]] || : "${FIRMS_MAP_KEY:?Set FIRMS_MAP_KEY}"

SLUG=forest-fire-mapping-tutorial
NAME=fire_alert_count

enter_work_dir "$SLUG"
if [[ -n "${REPO_DIR:-}" ]]; then
  # Use the grid of a checkout where steps 1 and 2 have already run.
  log "Use the grid in $REPO_DIR"
  mkdir -p repo/output/firms_grid
  cp "$(ls -t "$REPO_DIR"/output/firms_grid/*.tif | head -n 1)" repo/output/firms_grid/
else
  clone_repo forest-fire-mapping-tutorial repo

  log "Configure the tutorial"
  cp repo/.env.example repo/.env
  for var in FIRMS_MAP_KEY COUNTRY PROVINCES AOI_NAME AOI_TITLE START_DATE END_DATE; do
    if [[ -n "${!var:-}" ]]; then
      sed -i "/^$var=/d" repo/.env
      printf '%s="%s"\n' "$var" "${!var}" >>repo/.env
    fi
  done

  log "Run steps 1 and 2"
  (
    cd repo
    docker compose build
    docker compose run --rm firms
    docker compose run --rm firms_grid
  )
fi

grid="$(ls -t repo/output/firms_grid/*.tif 2>/dev/null | head -n 1)"
[[ -n "$grid" ]] || { echo "The tutorial did not write a grid in repo/output/firms_grid/" >&2; exit 1; }
log "Grid: $grid"

make_data_cog "$grid" "$NAME.tif"

# Alerts per cell: 0 (no alerts) and 65535 (sea, water, outside) are not drawn.
# Yellow to dark red, close to the tutorial's log-scaled YlOrRd.
cat >colors.txt <<'EOF'
nv 0 0 0 0
0 0 0 0 0
1 254 217 118 255
2 254 178 76 255
5 253 141 60 255
10 252 78 42 255
20 227 26 28 255
50 189 0 38 255
100 128 0 38 255
EOF
make_visual_cog "$NAME.tif" colors.txt "${NAME}_visual.tif" interpolate NEAREST

upload "$SLUG" "$NAME.tif" "${NAME}_visual.tif"
