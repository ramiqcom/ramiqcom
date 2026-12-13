# Project map data

Scripts that publish the output map of each portfolio project as Cloud Optimized GeoTIFFs (COGs) in a public Google Cloud Storage bucket. The website draws them with deck.gl on its project pages.

Each script uploads two files to `gs://$DATA_BUCKET/portfolio/<slug>/`:

- `<name>.tif`: the data, in its own CRS and values, for download and analysis.
- `<name>_visual.tif`: an 8-bit RGBA COG on the Web Mercator grid, styled with the project's colours. The website reads this one.

Projects whose map comes from Earth Engine (indonesia-biomass, landcover-analysis, world-population) have no script: the website asks Earth Engine for tiles directly. oil-palm-papua has no public map, because its inputs and outputs are private.

## Scripts

| Script | What it does | Needs |
|---|---|---|
| `hansen-global-forest-change.sh` | Cuts the loss year map over a bounding box from the project's public COGs | Nothing to run first |
| `forest-classification-gedi.sh` | Rasterizes the forest classes committed in the repository | Nothing to run first |
| `remote-sensing-python.sh` | Rasterizes the oil palm change committed in the repository | Nothing to run first |
| `meta-crown-delineation.sh` | Runs the notebook on its sample area, then rasterizes the crowns by tree height | uv |
| `forest-fire-mapping-tutorial.sh` | Runs steps 1 and 2 of the tutorial, then styles the fire alert grid | Docker, `FIRMS_MAP_KEY` |
| `deep-learning-lc-unet.sh` | Trains the U-Net and predicts the scene, then styles it | Python with TensorFlow; long without a GPU |

All of them need `gcloud`, logged in with write access to the bucket, and GDAL 3.8 or newer, installed or through Docker (`GDAL_DOCKER=1`).

## Usage

The site uses `gee-ramiqcom-bucket` (project `ee-ramiqcom`), which is already publicly readable. The website reads the files through its own `/api/data/...` route, so the bucket needs no CORS rules. `setup-bucket.sh` is only for a new bucket: it makes every object in it publicly readable, so only use it for data you may publish.

Run a script from anywhere; it works in `.data-work/<slug>/` under the current folder. Set the gcloud account and project if your default is another one:

```sh
CLOUDSDK_CORE_ACCOUNT=ramiqcom@gmail.com CLOUDSDK_CORE_PROJECT=ee-ramiqcom \
DATA_BUCKET=gee-ramiqcom-bucket ./scripts/data/forest-classification-gedi.sh
```

`DRY_RUN=1` makes the files without uploading them. Each script lists its own options at the top.

Finally, set `DATA_BASE_URL=https://storage.googleapis.com/<bucket>/portfolio` on the website (the `DATA_BASE_URL` variable of the GitHub repository).

## Adding a project map

1. Write a script that sources `lib.sh`, makes a one-band raster, and calls `make_data_cog`, `make_visual_cog` with a gdaldem colour file, and `upload`.
2. Add a `map` entry with `kind: 'cog'` and the path of the visual COG to the project in `application/website-next/src/data/portfolio.ts`, with its legend and caption.
