# ramiqcom

The Next.js and React portfolio website of Ramadhan, a remote sensing data scientist. The home page shows projects, research papers, and YouTube tutorials, and each project has its own page at `/projects/<slug>` with its method, tools, data sources and a web map of its output.

## Requirements

- Node.js 20 or newer

## Development

```sh
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Updating content

All projects, papers, videos, and contact links live in [`src/data/portfolio.ts`](src/data/portfolio.ts). Edit that file to update the site.

## Project maps

Each project page has one MapLibre map of the project's output, from one of two sources (the `map` entry of a project in `portfolio.ts`):

- `kind: 'cog'`: a styled Cloud Optimized GeoTIFF in a public bucket, read through the same-origin proxy `/api/data/<path>` (which forwards range requests to `DATA_BASE_URL`, so the bucket needs no CORS, and serves only the paths that project maps name), drawn in the browser with deck.gl and [`@developmentseed/deck.gl-geotiff`](https://github.com/developmentseed/deck.gl-raster). The files are made and uploaded by the scripts in [`scripts/data/`](../../scripts/data/README.md) at the root of the repository.
- `kind: 'ee'`: Earth Engine tiles. The server builds the image in [`src/lib/ee-layers.ts`](src/lib/ee-layers.ts), and `/api/projects/<slug>/tiles` returns its XYZ tile URL, so no Earth Engine credentials reach the browser.

The MapLibre web worker is copied from `node_modules` to `public/` by the `predev` and `prebuild` scripts.

Environment variables (set them in `.env.local` for development):

| Variable | Used for |
|---|---|
| `DATA_BASE_URL` | Base URL of the COGs, for example `https://storage.googleapis.com/<bucket>/portfolio` |
| `EE_PROJECT` | Cloud project with the Earth Engine API enabled and registered for Earth Engine |
| `EE_SERVICE_ACCOUNT_KEY` | Optional: JSON key of an Earth Engine service account. Without it, the server uses Application Default Credentials: the Cloud Run service account, or `gcloud auth application-default login` locally |
| `LC_COLLECTION` | Earth Engine asset collection of the KLHK land cover, for the indonesia-biomass map |

## Production

```sh
npm run build
npm run start
```

To run with Docker Compose, use `docker compose up --build` from this directory or from `application/`.

## Deploying to Google Cloud Run

The workflow at `.github/workflows/deploy.yml` deploys this folder to Cloud Run from source on every push to `main` that changes this app. Cloud Build builds the image with the `Dockerfile` here and stores it in the `cloud-run-source-deploy` Artifact Registry repository, which is created automatically. The workflow can also be started manually from the Actions tab.

One-time setup in Google Cloud:

1. Enable the Cloud Run, Cloud Build, and Artifact Registry APIs.
2. Create a deployer service account with the roles `Cloud Run Source Developer` (`roles/run.sourceDeveloper`) and `Service Usage Consumer` (`roles/serviceusage.serviceUsageConsumer`), plus `Service Account User` (`roles/iam.serviceAccountUser`) on the Compute Engine default service account.
3. Give the Compute Engine default service account, which Cloud Build uses, the `Cloud Run Builder` role (`roles/run.builder`).
4. Create a JSON key for the deployer service account. Keep it out of git and delete the local copy once it is stored in GitHub.
5. For the Earth Engine maps: enable the Earth Engine API in the `EE_PROJECT` project, register it for Earth Engine, and give the Cloud Run service account (the Compute Engine default service account unless you set another) the `Earth Engine Resource Viewer` (`roles/earthengine.viewer`) and `Service Usage Consumer` roles in that project, plus read access to the `LC_COLLECTION` assets.

Then add these in the GitHub repository settings.

Variables:

- `GCP_PROJECT_ID`
- `GCP_REGION`, for example `europe-west4`
- `CLOUD_RUN_SERVICE`
- `DATA_BASE_URL`, `EE_PROJECT` and `LC_COLLECTION` (see Project maps)

Secrets:

- `GCP_SA_KEY`, the full contents of the service account JSON key
