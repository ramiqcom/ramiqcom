#!/usr/bin/env bash
# Runs the U-Net land cover notebooks and publishes the predicted land cover.
#
# 1. Clones github.com/ramiqcom/deep-learning-lc-unet.
# 2. Runs preprocess.ipynb then modelling.ipynb headless. They read the public
#    Kerinci Landsat composite and KLHK land cover, train the U-Net and write
#    data/LC_Prediction_v1.tif. Training takes long without a GPU, and results
#    change between runs because no random seed is set.
# 3. Publishes the prediction as a data COG and as the styled COG the website draws.
#
# Known issue: modelling.ipynb predicts on a 2560 x 2560 grid but writes it with
# the source's size and transform (2692 x 2751). If the last cell fails, fix
# that write in the repository, then run this script again.
#
# Needs: git, Python 3.9 to 3.12 (for TensorFlow 2.18), GDAL (or Docker), gcloud.
# Usage: DATA_BUCKET=my-portfolio-data ./deep-learning-lc-unet.sh

source "$(dirname "${BASH_SOURCE[0]}")/lib.sh"

SLUG=deep-learning-lc-unet
NAME=lc_unet_kerinci

enter_work_dir "$SLUG"
clone_repo deep-learning-lc-unet repo

log "Install and run the notebooks"
(
  cd repo
  [[ -d .venv ]] || "$PYTHON" -m venv .venv
  bin=.venv/bin
  [[ -d .venv/Scripts ]] && bin=.venv/Scripts
  # requirements.txt pins Windows-only packages; drop them on other systems.
  if [[ "$OSTYPE" == msys* || "$OSTYPE" == cygwin* ]]; then
    cp requirements.txt requirements.run.txt
  else
    grep -viE '^(pywin32|tensorflow[-_]intel)' requirements.txt >requirements.run.txt
  fi
  "$bin/python" -m pip install -r requirements.run.txt nbconvert ipykernel
  mkdir -p data/lcs data/images
  for notebook in preprocess.ipynb modelling.ipynb; do
    "$bin/python" -m jupyter nbconvert --to notebook --execute "$notebook" \
      --output "executed_$notebook" --ExecutePreprocessor.timeout=-1
  done
)

prediction=repo/data/LC_Prediction_v1.tif
[[ -f "$prediction" ]] || { echo "The notebooks did not write $prediction" >&2; exit 1; }

make_data_cog "$prediction" "$NAME.tif"

# Classes 1 to 22: the KLHK classes in data/lc.json, in order.
cat >colors.txt <<'EOF'
nv 0 0 0 0
0 0 0 0 0
1 0 100 0 255
2 34 139 34 255
3 75 0 130 255
4 128 128 0 255
5 50 205 50 255
6 144 238 144 255
7 255 69 0 255
8 240 128 128 255
9 210 180 140 255
10 173 255 47 255
11 135 206 250 255
12 106 90 205 255
13 107 142 35 255
14 102 205 170 255
15 255 215 0 255
16 255 165 0 255
17 0 128 128 255
18 230 230 250 255
19 178 34 34 255
20 199 21 133 255
21 160 82 45 255
22 127 255 212 255
EOF
make_visual_cog "$NAME.tif" colors.txt "${NAME}_visual.tif" exact NEAREST

upload "$SLUG" "$NAME.tif" "${NAME}_visual.tif"
