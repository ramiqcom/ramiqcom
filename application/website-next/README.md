# ramiqcom

The Next.js and React portfolio website of Ramadhan, a remote sensing data scientist. It is a single page showing projects, research papers, and YouTube tutorials.

## Requirements

- Node.js 18

## Development

```sh
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Updating content

All projects, papers, videos, and contact links live in [`src/data/portfolio.ts`](src/data/portfolio.ts). Edit that file to update the site.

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

Then add these in the GitHub repository settings.

Variables:

- `GCP_PROJECT_ID`
- `GCP_REGION`, for example `europe-west4`
- `CLOUD_RUN_SERVICE`

Secrets:

- `GCP_SA_KEY`, the full contents of the service account JSON key
