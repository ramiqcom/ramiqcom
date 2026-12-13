#!/usr/bin/env bash
# One-time setup of the bucket that serves the project maps to the website.
#
# It creates the bucket if it does not exist, makes its objects PUBLICLY
# readable (anyone with the URL can download them), and allows browsers to read
# them with HTTP range requests (CORS), which deck.gl needs for COGs.
# Only put data in this bucket that you are allowed to publish.
#
# Usage: DATA_BUCKET=my-portfolio-data DATA_REGION=europe-west4 ./setup-bucket.sh

set -euo pipefail

: "${DATA_BUCKET:?Set DATA_BUCKET}"
DATA_REGION="${DATA_REGION:-europe-west4}"
# Comma-separated list of the sites that may read the data.
ALLOWED_ORIGINS="${ALLOWED_ORIGINS:-*}"

if ! gcloud storage buckets describe "gs://$DATA_BUCKET" >/dev/null 2>&1; then
  gcloud storage buckets create "gs://$DATA_BUCKET" \
    --location="$DATA_REGION" --uniform-bucket-level-access
fi

gcloud storage buckets add-iam-policy-binding "gs://$DATA_BUCKET" \
  --member=allUsers --role=roles/storage.objectViewer

origins="$(printf '"%s",' ${ALLOWED_ORIGINS//,/ })"
cors="$(mktemp)"
cat >"$cors" <<EOF
[
  {
    "origin": [${origins%,}],
    "method": ["GET", "HEAD"],
    "responseHeader": ["Range", "Content-Range", "Content-Length", "Content-Type", "Accept-Ranges", "ETag"],
    "maxAgeSeconds": 3600
  }
]
EOF
gcloud storage buckets update "gs://$DATA_BUCKET" --cors-file="$cors"
rm -f "$cors"

echo "Bucket ready: https://storage.googleapis.com/$DATA_BUCKET"
echo "Set DATA_BASE_URL=https://storage.googleapis.com/$DATA_BUCKET/${DATA_PREFIX:-portfolio} on the website."
